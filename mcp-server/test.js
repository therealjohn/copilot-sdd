#!/usr/bin/env node

import { loadPrompts, getPrompt } from './prompts.js';

async function testPrompts() {
  console.log('🧪 Testing SDD Prompts MCP Server...\n');
  
  try {
    // Test loading prompts
    console.log('📝 Loading prompts...');
    const prompts = await loadPrompts();
    
    if (prompts.length === 0) {
      console.error('❌ No prompts loaded!');
      return;
    }
    
    console.log(`✅ Loaded ${prompts.length} prompts:`);
    prompts.forEach(prompt => {
      console.log(`   - ${prompt.name}: ${prompt.description}`);
      if (prompt.arguments.length > 0) {
        console.log(`     Arguments: ${prompt.arguments.map(a => a.name).join(', ')}`);
      }
    });
    console.log();
    
    // Test getting a specific prompt
    console.log('🔍 Testing prompt retrieval...');
    const testPrompt = await getPrompt('sdd-init', { featureName: 'test-feature' });
    
    if (testPrompt) {
      console.log(`✅ Retrieved prompt: ${testPrompt.name}`);
      console.log(`   Content preview: ${testPrompt.content.substring(0, 100)}...`);
      
      // Check if argument substitution worked
      if (testPrompt.content.includes('test-feature')) {
        console.log('✅ Argument substitution working correctly');
      } else {
        console.log('⚠️  Argument substitution may not be working');
      }
    } else {
      console.log('❌ Failed to retrieve test prompt');
    }
    
    console.log('\n🎉 Test completed successfully!');
    console.log('\nNext steps:');
    console.log('1. Run: cd mcp-server && npm install');
    console.log('2. Start server: npm start');
    console.log('3. Configure MCP client to use this server');
    
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testPrompts();
