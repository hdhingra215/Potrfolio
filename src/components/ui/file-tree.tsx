"use client"

import { useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { LinkPreview } from "@/components/ui/link-preview"

interface FileNode {
  name: string
  type: "file" | "folder"
  children?: FileNode[]
  extension?: string
}

interface FileTreeProps {
  data: FileNode[]
  className?: string
  onItemClick?: () => void
  tooltips?: Record<string, ReactNode>
  linkPreviews?: Record<string, string>
}

interface FileItemProps {
  node: FileNode
  depth: number
  isLast: boolean
  parentPath: boolean[]
  onItemClick?: () => void
  tooltips?: Record<string, ReactNode>
  linkPreviews?: Record<string, string>
}

const getFileIcon = (extension?: string) => {
  const iconMap: Record<string, { color: string; icon: string }> = {
    tsx: { color: "text-[oklch(0.65_0.18_220)]", icon: "⚛" },
    ts: { color: "text-[oklch(0.6_0.15_230)]", icon: "◆" },
    jsx: { color: "text-[oklch(0.7_0.2_200)]", icon: "⚛" },
    js: { color: "text-[oklch(0.8_0.18_90)]", icon: "◆" },
    css: { color: "text-[oklch(0.65_0.2_280)]", icon: "◈" },
    json: { color: "text-[oklch(0.75_0.15_85)]", icon: "{}" },
    md: { color: "text-muted-foreground", icon: "◊" },
    svg: { color: "text-[oklch(0.7_0.15_160)]", icon: "◐" },
    png: { color: "text-[oklch(0.65_0.12_160)]", icon: "◑" },
    default: { color: "text-muted-foreground", icon: "◇" },
  }
  return iconMap[extension || "default"] || iconMap.default
}

function FileItem({ node, depth, isLast, parentPath, onItemClick, tooltips, linkPreviews }: FileItemProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const isFolder = node.type === "folder"
  const hasChildren = isFolder && node.children && node.children.length > 0
  const fileIcon = getFileIcon(node.extension)
  const tooltip = tooltips?.[node.name]
  const linkPreviewUrl = linkPreviews?.[node.name]

  return (
    <div className="select-none">
      <div
        className={cn(
          "group/row relative flex items-center gap-2 py-1 px-2 rounded-md cursor-pointer w-full",
          "transition-all duration-200 ease-out",
          isHovered && "bg-file-tree-hover",
        )}
        onClick={() => {
          onItemClick?.()
          if (isFolder) setIsOpen(!isOpen)
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {/* Tree lines */}
        {depth > 0 && (
          <div className="absolute left-0 top-0 bottom-0 flex" style={{ left: `${(depth - 1) * 16 + 16}px` }}>
            <div className={cn("w-px transition-colors duration-200", isHovered ? "bg-primary/40" : "bg-border/50")} />
          </div>
        )}

        {/* Folder/File indicator */}
        <div
          className={cn(
            "flex items-center justify-center w-4 h-4 transition-transform duration-200 ease-out",
            isFolder && isOpen && "rotate-90",
          )}
        >
          {isFolder ? (
            <svg
              width="6"
              height="8"
              viewBox="0 0 6 8"
              fill="none"
              className={cn("transition-colors duration-200", isHovered ? "text-primary" : "text-muted-foreground")}
            >
              <path
                d="M1 1L5 4L1 7"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <span className={cn("text-xs transition-opacity duration-200", fileIcon.color)}>{fileIcon.icon}</span>
          )}
        </div>

        {/* Icon */}
        <div
          className={cn(
            "flex items-center justify-center w-5 h-5 rounded transition-all duration-200",
            isFolder
              ? isHovered
                ? "text-folder-icon scale-110"
                : "text-folder-icon/80"
              : isHovered
                ? cn(fileIcon.color, "scale-110")
                : cn(fileIcon.color, "opacity-70"),
          )}
        >
          {isFolder ? (
            <svg width="16" height="14" viewBox="0 0 16 14" fill="currentColor">
              <path d="M1.5 1C0.671573 1 0 1.67157 0 2.5V11.5C0 12.3284 0.671573 13 1.5 13H14.5C15.3284 13 16 12.3284 16 11.5V4.5C16 3.67157 15.3284 3 14.5 3H8L6.5 1H1.5Z" />
            </svg>
          ) : (
            <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor" opacity="0.8">
              <path d="M1.5 0C0.671573 0 0 0.671573 0 1.5V14.5C0 15.3284 0.671573 16 1.5 16H12.5C13.3284 16 14 15.3284 14 14.5V4.5L9.5 0H1.5Z" />
              <path d="M9 0V4.5H14" fill="currentColor" fillOpacity="0.5" />
            </svg>
          )}
        </div>

        {/* Name */}
        {linkPreviewUrl ? (
          <LinkPreview url={linkPreviewUrl} className="font-mono text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            <span>{node.name}</span>
          </LinkPreview>
        ) : (
          <span
            className={cn(
              "font-mono text-sm transition-colors duration-200",
              isFolder
                ? isHovered
                  ? "text-foreground"
                  : "text-foreground/90"
                : isHovered
                  ? "text-foreground"
                  : "text-muted-foreground",
            )}
          >
            {node.name}
          </span>
        )}

        {/* Hover indicator */}
        <div
          className={cn(
            "absolute right-2 w-1.5 h-1.5 rounded-full bg-primary transition-all duration-200",
            isHovered ? "opacity-100 scale-100" : "opacity-0 scale-0",
          )}
        />

        {/* Inline tooltip — stays visible on hover because it's inside the row */}
        {tooltip && !linkPreviewUrl && (
          <div
            className={cn(
              "absolute left-full ml-2 top-1/2 -translate-y-1/2 z-20 pointer-events-auto",
              "opacity-0 scale-95 transition-all duration-200",
              isHovered && "opacity-100 scale-100",
            )}
          >
            {tooltip}
          </div>
        )}
      </div>

      {/* Children with animated height */}
      {hasChildren && (
        <div
          className={cn(
            "overflow-hidden transition-all duration-300 ease-out",
            isOpen ? "opacity-100" : "opacity-0 h-0",
          )}
          style={{
            maxHeight: isOpen ? `${node.children!.length * 100}px` : "0px",
          }}
        >
          {node.children!.map((child, index) => (
            <FileItem
              key={child.name}
              node={child}
              depth={depth + 1}
              isLast={index === node.children!.length - 1}
              parentPath={[...parentPath, !isLast]}
              onItemClick={onItemClick}
              tooltips={tooltips}
              linkPreviews={linkPreviews}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export function FileTree({ data, className, onItemClick, tooltips, linkPreviews }: FileTreeProps) {
  return (
    <div
      className={cn(
        "bg-file-tree-bg rounded-lg border border-border/50 p-3 font-mono",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-2 pb-3 mb-2 border-b border-border/30">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[oklch(0.65_0.2_25)]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[oklch(0.75_0.18_85)]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[oklch(0.65_0.18_150)]" />
        </div>
        <span className="text-xs text-muted-foreground ml-2">explorer</span>
      </div>

      {/* Tree */}
      <div className="space-y-0.5">
        {data.map((node, index) => (
          <FileItem key={node.name} node={node} depth={0} isLast={index === data.length - 1} parentPath={[]} onItemClick={onItemClick} tooltips={tooltips} linkPreviews={linkPreviews} />
        ))}
      </div>
    </div>
  )
}
