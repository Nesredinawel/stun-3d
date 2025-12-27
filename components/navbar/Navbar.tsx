import { NavbarMiddleMenu } from "./NavbarMiddleMenu"
import { RightActions } from "./RightActions"
import { ThemeSwitcher } from "./ThemeSwitcher" // <- import

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full  bg-transparent dark:bg-transparent  px-20">
      <div className="container mx-auto flex h-16 items-center justify-between">
        {/* Left: Logo */}
        <div className="text-lg font-semibold">
          <p className="text-3xl text-black dark:text-white">LOGO</p>
        </div>

 

        {/* Right: Actions */}
        <div className="flex items-center gap-4">
            <ThemeSwitcher /> {/* <- added here */}
    
          
        </div>
      </div>
    </header>
  )
}
