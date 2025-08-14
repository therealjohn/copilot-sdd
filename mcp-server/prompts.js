import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Parse frontmatter from a markdown file
 * @param {string} content - The file content
 * @returns {Object} - { frontmatter: object, body: string }
 */
function parseFrontmatter(content) {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);
  
  if (!match) {
    return { frontmatter: {}, body: content };
  }
  
  const [, frontmatterText, body] = match;
  const frontmatter = {};
  
  // Parse YAML-like frontmatter
  const lines = frontmatterText.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    if (trimmed.includes(':')) {
      const [key, ...valueParts] = trimmed.split(':');
      const value = valueParts.join(':').trim();
      
      // Handle arrays
      if (value.startsWith('[') && value.endsWith(']')) {
        try {
          frontmatter[key.trim()] = JSON.parse(value);
        } catch {
          frontmatter[key.trim()] = value;
        }
      } else {
        // Remove quotes if present
        frontmatter[key.trim()] = value.replace(/^['"]|['"]$/g, '');
      }
    }
  }
  
  return { frontmatter, body };
}

/**
 * Extract input arguments from prompt content
 * @param {string} content - The prompt content
 * @returns {Array} - Array of argument definitions
 */
function extractArguments(content) {
  const argumentPattern = /\$\{input:(\w+)\}/g;
  const args = [];
  const seen = new Set();
  
  let match;
  while ((match = argumentPattern.exec(content)) !== null) {
    const argName = match[1];
    if (!seen.has(argName)) {
      seen.add(argName);
      args.push({
        name: argName,
        description: `Input parameter: ${argName}`,
        required: true
      });
    }
  }
  
  return args;
}

/**
 * Load all prompt files from the .github/prompts directory
 * @returns {Promise<Array>} - Array of prompt definitions
 */
export async function loadPrompts() {
  const promptsDir = path.join(__dirname, '..', '.github', 'prompts');
  
  try {
    const files = await fs.readdir(promptsDir);
    const prompts = [];
    
    for (const file of files) {
      if (!file.endsWith('.prompt.md')) continue;
      
      const filePath = path.join(promptsDir, file);
      const content = await fs.readFile(filePath, 'utf-8');
      const { frontmatter, body } = parseFrontmatter(content);
      
      // Extract the base name (remove 'spec-' prefix and '.prompt.md' suffix)
      const baseName = file.replace('spec-', '').replace('.prompt.md', '');
      const promptName = `sdd-${baseName}`;
      
      const args = extractArguments(body);
      
      prompts.push({
        name: promptName,
        description: `Spec-Driven Development: ${baseName.replace('-', ' ')} phase`,
        content: body,
        arguments: args,
        tools: frontmatter.tools || [],
        mode: frontmatter.mode || 'standard'
      });
    }
    
    // Sort prompts by logical workflow order
    const workflowOrder = ['init', 'new', 'approve', 'plan', 'tasks', 'implement', 'deploy', 'status'];
    prompts.sort((a, b) => {
      const aIndex = workflowOrder.findIndex(order => a.name.includes(order));
      const bIndex = workflowOrder.findIndex(order => b.name.includes(order));
      return aIndex - bIndex;
    });
    
    return prompts;
  } catch (error) {
    console.error('Error loading prompts:', error);
    return [];
  }
}

/**
 * Get a specific prompt by name
 * @param {string} name - The prompt name
 * @param {Object} args - Arguments to substitute in the prompt
 * @returns {Promise<Object|null>} - The prompt with substituted arguments
 */
export async function getPrompt(name, args = {}) {
  const prompts = await loadPrompts();
  const prompt = prompts.find(p => p.name === name);
  
  if (!prompt) {
    return null;
  }
  
  // Substitute arguments in the content
  let content = prompt.content;
  for (const [key, value] of Object.entries(args)) {
    const pattern = new RegExp(`\\$\\{input:${key}\\}`, 'g');
    content = content.replace(pattern, value);
  }
  
  return {
    ...prompt,
    content
  };
}
