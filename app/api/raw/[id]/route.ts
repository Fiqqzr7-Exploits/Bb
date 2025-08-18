import { type NextRequest, NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

async function getStorageData(filename: string) {
  try {
    const filePath = path.join(process.cwd(), "data", filename)
    const data = await fs.readFile(filePath, "utf8")
    return JSON.parse(data)
  } catch (error) {
    return filename === "kicked-users.json" ? [] : {}
  }
}

async function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), "data")
  try {
    await fs.access(dataDir)
  } catch {
    await fs.mkdir(dataDir, { recursive: true })
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const userId = request.nextUrl.searchParams.get("userId")
    const scriptId = params.id
    const acceptHeader = request.headers.get("accept") || ""

    await ensureDataDirectory()

    const projects = await getStorageData("projects.json")
    const project = projects[scriptId]

    if (!project) {
      // If requesting JSON (from pastebin interface), return JSON error
      if (acceptHeader.includes("application/json")) {
        return NextResponse.json(
          { error: "Project not found" }, 
          { status: 404 }
        )
      }
      
      // Otherwise return Lua script error (for Roblox HttpGet)
      return new NextResponse(
        `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("Script not found or has been removed!")`,
        {
          status: 404,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-cache, no-store, must-revalidate",
          },
        },
      )
    }

    // If requesting JSON data (from the pastebin interface)
    if (acceptHeader.includes("application/json")) {
      return NextResponse.json({
        project,
        success: true
      })
    }

    // For Roblox HttpGet requests (raw script content)
    if (!userId && project.type === "user-management") {
      return new NextResponse(
        `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("Invalid user identification!")`,
        {
          status: 400,
          headers: { "Content-Type": "text/plain" },
        },
      )
    }

    const kickedUsers = await getStorageData("kicked-users.json")
    const kickedUser = kickedUsers.find((user: any) => user.userId === userId)

    if (kickedUser) {
      return new NextResponse(
        `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("You have been kicked: ${kickedUser.reason || "No reason provided"}")`,
        {
          status: 200,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-cache, no-store, must-revalidate",
          },
        },
      )
    }

    if (project.type === "free-for-all") {
      return new NextResponse(project.script, {
        status: 200,
        headers: {
          "Content-Type": "text/plain",
          "Cache-Control": "no-cache, no-store, must-revalidate",
          "X-LuaGuard-Protected": "true",
        },
      })
    } else if (project.type === "user-management") {
      // Check if user is blacklisted first
      if (project.blacklisted?.includes(userId)) {
        return new NextResponse(
          `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("You are blacklisted from this script!")`,
          {
            status: 200,
            headers: {
              "Content-Type": "text/plain",
              "Cache-Control": "no-cache, no-store, must-revalidate",
            },
          },
        )
      }

      // Check if user is whitelisted
      if (project.whitelisted?.includes(userId)) {
        return new NextResponse(project.script, {
          status: 200,
          headers: {
            "Content-Type": "text/plain",
            "Cache-Control": "no-cache, no-store, must-revalidate",
            "X-LuaGuard-Protected": "true",
          },
        })
      } else {
        return new NextResponse(
          `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("You are not whitelisted for this script!")`,
          {
            status: 200,
            headers: {
              "Content-Type": "text/plain",
              "Cache-Control": "no-cache, no-store, must-revalidate",
            },
          },
        )
      }
    }

    // Default unauthorized response
    return new NextResponse(
      `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("Access denied - Invalid project type!")`,
      {
        status: 403,
        headers: { "Content-Type": "text/plain" },
      },
    )
  } catch (error) {
    console.error("Error serving script:", error)
    
    // Return appropriate error format based on request type
    const acceptHeader = request.headers.get("accept") || ""
    if (acceptHeader.includes("application/json")) {
      return NextResponse.json(
        { error: "Server error - Please try again later!" }, 
        { status: 500 }
      )
    }
    
    return new NextResponse(
      `-- LuaGuard Protection System\ngame.Players.LocalPlayer:Kick("Server error - Please try again later!")`,
      {
        status: 500,
        headers: { "Content-Type": "text/plain" },
      },
    )
  }
}