import type { TOCNode, InsertChecklistItem } from "@shared/schema";

export function extractTOC(content: string, sourcePath: string): TOCNode[] {
  const lines = content.split("\n");
  const toc: TOCNode[] = [];
  const stack: { node: TOCNode; depth: number }[] = [];

  lines.forEach((line, index) => {
    // Match markdown headings (# Header)
    const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
    if (headingMatch) {
      const depth = headingMatch[1].length - 1; // H1 = 0, H2 = 1, etc.
      const title = headingMatch[2].trim();

      const node: TOCNode = {
        title,
        depth,
        lineNumber: index + 1,
        children: [],
      };

      // Remove items from stack that are deeper or same level
      while (stack.length > 0 && stack[stack.length - 1].depth >= depth) {
        stack.pop();
      }

      if (stack.length === 0) {
        // Root level item
        toc.push(node);
      } else {
        // Add as child to the item on top of stack
        const parent = stack[stack.length - 1].node;
        if (!parent.children) {
          parent.children = [];
        }
        parent.children.push(node);
      }

      stack.push({ node, depth });
    }
  });

  return toc;
}

export function tocToChecklist(
  toc: TOCNode[],
  sourcePath: string,
  lectureId?: string
): Omit<InsertChecklistItem, "createdAt">[] {
  const items: Omit<InsertChecklistItem, "createdAt">[] = [];

  function traverse(nodes: TOCNode[], depth: number = 0) {
    nodes.forEach((node) => {
      items.push({
        lectureId: lectureId || null,
        title: node.title,
        depth,
        status: "pending",
        estimateMinutes: estimateMinutes(node.title),
        contextSnippet: `From ${sourcePath}${node.lineNumber ? ` (line ${node.lineNumber})` : ""}`,
        sourcePath,
        completedAt: null,
      });

      if (node.children && node.children.length > 0) {
        traverse(node.children, depth + 1);
      }
    });
  }

  traverse(toc);
  return items;
}

function estimateMinutes(title: string): number | null {
  // Simple heuristic: estimate based on title length and keywords
  const lowerTitle = title.toLowerCase();
  
  if (lowerTitle.includes("introduction") || lowerTitle.includes("overview")) {
    return 15;
  }
  if (lowerTitle.includes("exercise") || lowerTitle.includes("practice")) {
    return 30;
  }
  if (lowerTitle.includes("project") || lowerTitle.includes("implementation")) {
    return 60;
  }
  
  // Default estimate based on title length
  const words = title.split(" ").length;
  if (words < 5) return 10;
  if (words < 10) return 20;
  return 30;
}
