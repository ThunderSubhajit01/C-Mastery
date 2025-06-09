
'use client';

import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LogIn, LogOut, UserCircle, Users, AlertTriangle, Loader2 } from 'lucide-react';
import Link from 'next/link';

// Simple SVG for Google Icon
const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    <path d="M1 1h22v22H1z" fill="none"/>
  </svg>
);

export function UserAuthDisplay() {
  const {
    currentUser,
    loading,
    signInWithGoogle,
    signInWithFacebook,
    signInAsGuest,
    signOut,
    isFirebaseInitialized,
    error
  } = useAuth();

  if (loading) {
    return (
      <Button variant="outline" size="icon" disabled className="rounded-full">
        <Loader2 className="h-5 w-5 animate-spin" />
      </Button>
    );
  }

  if (!isFirebaseInitialized) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            Login Unavailable
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel className="text-destructive">Firebase Not Configured</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>
            <p className="text-xs text-muted-foreground">
              Please ensure Firebase is correctly configured in .env.local or via the Settings page.
            </p>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href="/settings" className="w-full justify-start">
              <UserCircle className="mr-2 h-4 w-4" /> Go to Settings
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  if (currentUser) {
    const displayName = currentUser.isAnonymous ? 'Guest User' : currentUser.displayName || currentUser.email || 'User';
    const avatarLetter = displayName ? displayName.charAt(0).toUpperCase() : '?';

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarImage src={currentUser.photoURL || undefined} alt={displayName} />
              <AvatarFallback>{avatarLetter}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{displayName}</DropdownMenuLabel>
          {currentUser.email && <DropdownMenuItem disabled className="text-xs text-muted-foreground -mt-1 mb-1">{currentUser.email}</DropdownMenuItem>}
          <DropdownMenuSeparator />
          {/* Add any user-specific links here, e.g., Profile page */}
          {/* <DropdownMenuItem asChild><Link href="/profile">Profile</Link></DropdownMenuItem> */}
          <DropdownMenuItem onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          <UserCircle className="mr-2 h-5 w-5" />
          Sign In
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>Choose Sign-in Method</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signInWithGoogle} className="py-2">
          <GoogleIcon /> 
          <span className="ml-2">Sign in with Google</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={signInWithFacebook} className="py-2">
          <LogIn className="mr-2 h-4 w-4" /> {/* Placeholder icon */}
          Sign in with Facebook
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signInAsGuest} className="py-2">
          <Users className="mr-2 h-4 w-4" />
          Continue as Guest
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
