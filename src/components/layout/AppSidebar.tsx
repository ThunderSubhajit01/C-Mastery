
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator
} from '@/components/ui/sidebar';
import { CodeXml, LayoutDashboard, GraduationCap, PencilLine, ClipboardCheck, Settings, BookCopy, Sparkles } from 'lucide-react';
import { APP_NAME } from '@/lib/constants';
import { levels } from '@/lib/data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const mainNavItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/practice', label: 'Practice Pad', icon: PencilLine, className: "text-green-600 dark:text-green-500 hover:text-green-700 dark:hover:text-green-400 focus:text-green-700 dark:focus:text-green-400 [&[data-active=true]]:text-green-700 dark:[&[data-active=true]]:text-green-400 [&[data-active=true]]:border-green-500" },
  // { href: '/image-generator', label: 'AI Image Gen', icon: Sparkles }, // Removed
  // { href: '/examples', label: 'Code Examples', icon: BookCopy },
  // { href: '/exams', label: 'Exams', icon: ClipboardCheck },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" variant="sidebar" side="left" className="border-r">
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center gap-2">
          <CodeXml className="h-7 w-7 text-sidebar-primary" />
          <span className="text-lg font-semibold text-sidebar-foreground group-data-[collapsible=icon]:hidden">{APP_NAME}</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="flex-grow p-2">
        <SidebarMenu>
          {mainNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, className: "bg-accent text-accent-foreground" }}
                className={item.className}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="my-4" />
        
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <GraduationCap />
            <span>Learning Path</span>
          </SidebarGroupLabel>
          <Accordion type="multiple" className="w-full group-data-[collapsible=icon]:hidden">
            {levels.map((level) => (
              <AccordionItem value={level.id} key={level.id} className="border-b-0">
                <AccordionTrigger className="py-2 px-2 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground rounded-md hover:no-underline [&[data-state=open]>svg]:text-sidebar-primary">
                   <div className="flex items-center gap-2">
                    {level.icon && <level.icon className="h-4 w-4" />}
                    <span>{level.title}</span>
                   </div>
                </AccordionTrigger>
                <AccordionContent className="pl-4 pt-1 pb-0">
                  <SidebarMenu className="gap-0.5">
                    {level.lessons.map((lesson) => (
                      <SidebarMenuItem key={lesson.id}>
                         <SidebarMenuButton
                            asChild
                            size="sm"
                            className="h-auto py-1.5 justify-start text-sidebar-foreground/80 hover:text-sidebar-accent-foreground"
                            isActive={pathname === `/learn/${level.slug}/${lesson.id}`}
                          >
                          <Link href={`/learn/${level.slug}/${lesson.id}`}>
                            <span>{lesson.title}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                     <SidebarMenuItem>
                       <SidebarMenuButton
                          asChild
                          size="sm"
                          className="h-auto py-1.5 justify-start font-semibold text-sidebar-primary/90 hover:text-sidebar-primary"
                          isActive={pathname === `/exams/${level.slug}`}
                        >
                        <Link href={`/exams/${level.slug}`}>
                           <ClipboardCheck className="h-4 w-4" />
                           <span>Level Exam</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
           {/* Icon-only view for collapsed sidebar */}
           <SidebarMenu className="group-data-[collapsible=icon]:visible hidden">
             {levels.map((level) => (
                <SidebarMenuItem key={`${level.id}-icon`}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(`/learn/${level.slug}`) || pathname.startsWith(`/exams/${level.slug}`)}
                    tooltip={{ children: level.title, className: "bg-accent text-accent-foreground" }}
                  >
                    <Link href={`/learn/${level.slug}/${level.lessons[0].id}`}>
                      {level.icon ? <level.icon /> : <GraduationCap />}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
           </SidebarMenu>
        </SidebarGroup>

      </SidebarContent>
      <SidebarFooter className="p-2">
         <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild tooltip={{ children: "Settings", className: "bg-accent text-accent-foreground" }}>
                <Link href="/settings">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
