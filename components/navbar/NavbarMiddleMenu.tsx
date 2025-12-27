"use client"

import * as React from "react"
import Link from "next/link"

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"

export function NavbarMiddleMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>

        {/* Home (no dropdown) */}
        <NavigationMenuItem>
          <NavigationMenuLink
            asChild
            className={navigationMenuTriggerStyle()}
          >
            <Link href="/">Home</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Our Product (no dropdown) */}
        <NavigationMenuItem>
          <NavigationMenuLink
            asChild
            className={navigationMenuTriggerStyle()}
          >
            <Link href="/product">Our Product</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Resources (dropdown) */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-65 gap-3 p-2">
              <MenuItem
                title="Documentation"
                href="/resources/docs"
                description="Guides, API references, and tutorials"
              />
              <MenuItem
                title="Blog"
                href="/resources/blog"
                description="Latest updates, insights, and articles"
              />
              <MenuItem
                title="Community"
                href="/resources/community"
                description="Join discussions and get help"
              />
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Contacts (dropdown) */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Contacts</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-60 gap-3 p-2">
              <MenuItem
                title="Contact Us"
                href="/contact"
                description="Get in touch with our team"
              />
              <MenuItem
                title="Support"
                href="/support"
                description="We’re here to help you"
              />
              <MenuItem
                title="Careers"
                href="/careers"
                description="Join our growing team"
              />
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  )
}

/* ---------------------------------- */
/* Reusable dropdown item */
/* ---------------------------------- */
function MenuItem({
  title,
  description,
  href,
}: {
  title: string
  description: string
  href: string
}) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block rounded-md p-3 transition-colors hover:bg-accent"
        >
          <div className="text-sm font-medium">{title}</div>
          <p className="text-muted-foreground text-sm">
            {description}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}
