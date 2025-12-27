"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function RightActions() {
  return (
    <div className="flex items-center gap-3">
      {/* Login button */}
      <Link href="/login" passHref>
        <Button variant="outline" size="default" asChild>
          <span>Login</span>
        </Button>
      </Link>

      {/* Sign Up button */}
      <Link href="/signup" passHref>
        <Button variant="default" size="default" asChild>
          <span>Sign Up</span>
        </Button>
      </Link>

      {/* Optional: Add more action buttons here */}
      {/* Example: <Button variant="outline">Subscribe</Button> */}
    </div>
  )
}
