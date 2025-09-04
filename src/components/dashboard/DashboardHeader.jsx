// frontend/src/components/dashboard/DashboardHeader.jsx

import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import Button from "../ui/Button";
import Badge from "../ui/Badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/Avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/DropdownMenu";
import {
  Users,
  Bell,
  LogOut,
  User as UserIcon,
  Settings,
  Menu,
  LayoutGrid,
  Target, // <-- NEW: Import Target icon
  ShoppingBag, // <-- NEW: Import ShoppingBag icon
  Briefcase, // <-- NEW: Import Briefcase icon
} from "lucide-react";
import { getInitials } from "../../utils/helpers";

export function DashboardHeader() {
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // --- CHANGE MADE HERE: Added new navigation items ---
  const navigationItems = [
    { name: "Dashboard", to: "/dashboard", icon: LayoutGrid },
    { name: "Opportunities", to: "/opportunities", icon: Target },
    { name: "Marketplace", to: "/marketplace", icon: ShoppingBag },
    { name: "Jobs", to: "/jobs", icon: Briefcase },
    { name: "Mentors", to: "/mentors", icon: Users },
  ];

  const handleLogout = () => {
    logout();
  };

  const getNavLinkClass = ({ isActive }) =>
    `flex items-center space-x-2 text-sm font-medium transition-colors ${
      isActive
        ? "text-uganda-yellow font-bold"
        : "text-gray-300 hover:text-uganda-yellow"
    }`;

  // --- CHANGE MADE HERE: Updated styles for dark theme ---
  return (
    <header className="sticky top-0 z-50 bg-gray-800/80 backdrop-blur border-b border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-uganda-yellow rounded-lg flex items-center justify-center shadow-md">
              <Users className="w-5 h-5 text-black" />
            </div>
            <span className="text-xl font-bold text-white">LumaLink</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems.map((item) => (
              <NavLink key={item.name} to={item.to} className={getNavLinkClass}>
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* User Actions remain largely the same, but check class names for dark mode */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="relative text-gray-400 hover:text-uganda-yellow"
            >
              <Bell className="h-5 w-5" />
              <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-xs bg-uganda-red text-white">
                3
              </Badge>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-9 w-9 rounded-full border-2 border-uganda-yellow"
                >
                  <Avatar>
                    <AvatarImage
                      src={user?.profileImageUrl}
                      alt="User Avatar"
                    />
                    <AvatarFallback className="bg-uganda-red text-white">
                      {getInitials(`${user?.firstName} ${user?.lastName}`)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 bg-gray-800 border-gray-700 text-white"
                align="end"
              >
                <DropdownMenuLabel>
                  <p className="text-sm font-medium text-white">{`${user?.firstName} ${user?.lastName}`}</p>
                  <p className="text-xs text-gray-400">{user?.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem asChild>
                  <Link
                    to="/profile"
                    className="flex items-center w-full text-gray-300 hover:text-uganda-yellow"
                  >
                    <UserIcon className="mr-2 h-4 w-4" /> Profile
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-gray-700" />
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-uganda-red hover:text-red-400"
                >
                  <LogOut className="mr-2 h-4 w-4" /> Log Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-400 hover:text-uganda-yellow"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700">
            <nav className="flex flex-col space-y-3">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={getNavLinkClass}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
