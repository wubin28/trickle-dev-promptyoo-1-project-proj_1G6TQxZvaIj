const PromptOptimizer = {
  // Smart optimization using AI API
  async optimizeWithAI(originalPrompt) {
    const systemPrompt = `请按以下步骤优化用户给出的原始提示词：

1. 创建一个空的"辅助优化提示词"，用于优化用户提供的原始提示词（见后文）。

2. 如果原始提示词未指定AI要扮演的角色，请根据提示词内容确定相关领域，然后在"辅助优化提示词"后添加"你是xxx领域的专家"。这里的"xxx"指你根据提示词确定的专业领域。

3. 如果原始提示词未说明回复格式要求，在"辅助优化提示词"后添加"请提供主要观点的网页链接，以便核实"。

4. 如果原始提示词未提及用户对AI的顾虑，在"辅助优化提示词"后添加"如遇不确定信息，请如实告知，不要编造"。

5. 使用整理好的"辅助优化提示词"优化下面的原始提示词。确保优化后的提示词清晰流畅，且只提供优化后的提示词，不要在结果提示词之前和之后附加其他说明。

用户的原始提示词是：${originalPrompt}`;

    try {
      const response = await invokeAIAgent(systemPrompt, originalPrompt);
      return response;
    } catch (error) {
      console.error('AI optimization failed:', error);
      throw error;
    }
  },

  // Basic optimization as fallback
  optimizeBasic(originalPrompt) {
    return `你是专家。${originalPrompt}。请提供主要观点的网页链接，以便核实。如遇不确定信息，请如实告知，不要编造。`;
  },

  // Main optimization function
  async optimize(originalPrompt) {
    try {
      // Try AI optimization first
      return await this.optimizeWithAI(originalPrompt);
    } catch (error) {
      // Fallback to basic optimization
      console.warn('Using fallback optimization mode');
      return this.optimizeBasic(originalPrompt);
    }
  }
};