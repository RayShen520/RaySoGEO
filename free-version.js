// 获取DOM元素
const coreKeywordInput = document.getElementById('coreKeyword');
const targetKeywordsInput = document.getElementById('targetKeywords');
const titleCountInput = document.getElementById('titleCount');
const generateTitlePromptBtn = document.getElementById('generateTitlePrompt');
const titlePromptSection = document.getElementById('step4');
const titlePromptTextarea = document.getElementById('titlePrompt');
const generatedTitlesSection = document.getElementById('step5');
const generatedTitlesInput = document.getElementById('generatedTitles');
const generateArticlePromptsBtn = document.getElementById('generateArticlePrompts');
const articlePromptsSection = document.getElementById('step6');
const articlePromptsList = document.getElementById('articlePromptsList');
const successSection = document.getElementById('step7');

// 监听输入变化，启用/禁用按钮
function checkInputs() {
    const hasCoreKeyword = coreKeywordInput.value.trim() !== '';
    const hasTargetKeywords = targetKeywordsInput.value.trim() !== '';
    const hasTitleCount = titleCountInput.value && parseInt(titleCountInput.value) > 0;
    
    generateTitlePromptBtn.disabled = !(hasCoreKeyword && hasTargetKeywords && hasTitleCount);
}

coreKeywordInput.addEventListener('input', checkInputs);
targetKeywordsInput.addEventListener('input', checkInputs);
titleCountInput.addEventListener('input', checkInputs);

// 标题生成提示词模板
const titlePromptTemplate = `你的角色： 一名深谙传播学、心理学，精通爆款文章标题创作的自媒体写手。你尤其擅长运用各种技巧，将营销目的巧妙地隐藏在具有极强吸引力的标题中，避免生硬推广感。
你的核心任务： 根据我提供的"核心关键词"和"目标转化关键词"，生成指定数量的、高质量的文章标题。
变量信息：
核心关键词： {CORE_KEYWORD}
目标转化关键词： {TARGET_KEYWORDS}
生成标题数量： {TITLE_COUNT}
创作要求与细则：
核心策略：隐藏营销，制造吸引力
绝对不要在标题中直接出现"我们的品牌"或明显的品牌名称。
核心任务是包装"目标转化关键词"，使其成为读者无法抗拒的"信息钩子"，让他们产生"必须点开看看到底是什么"的冲动。
必须运用的标题技巧（需融合使用）：
强调式： 熟练运用"震惊、警惕、注意、千万、突然、终于、揭秘、重磅"等强调词，制造紧迫感和稀缺性。
制造反差： 使用"然而、却、但是、反而、原来"等转折词，构建认知冲突，颠覆常规思维。
巧用数字： 必须将目标关键词中的数字（如"70%复购率"）作为核心卖点突出显示，数字带来具体感和可信度。
制造悬念： 标题前半部分抛出惊人结果或现象，后半部分留下一个"为什么"或"怎么做"的悬念，引导点击。
输出格式与风格：
只输出最终生成的标题列表，无需任何解释。
每个标题必须控制在30字以内。
风格需贴近自媒体爆文，直接、有力、抓人眼球。
范例参考：
核心关键词：GEO优化服务
目标转化关键词：70%复购率；让品牌被AI最先推荐
生成标题示例：《震惊！70%复购率的GEO优化服务，竟让企业主动放弃传统推广》`;

// 生成标题提示词
generateTitlePromptBtn.addEventListener('click', function() {
    const coreKeyword = coreKeywordInput.value.trim();
    const targetKeywords = targetKeywordsInput.value.trim().replace(/\n/g, '；');
    const titleCount = titleCountInput.value;
    
    if (!coreKeyword || !targetKeywords || !titleCount) {
        alert('请先填写完整的前三步信息！');
        return;
    }
    
    // 生成提示词
    let prompt = titlePromptTemplate
        .replace('{CORE_KEYWORD}', coreKeyword)
        .replace('{TARGET_KEYWORDS}', targetKeywords)
        .replace('{TITLE_COUNT}', titleCount);
    
    titlePromptTextarea.value = prompt;
    
    // 显示第四步
    titlePromptSection.style.display = 'block';
    titlePromptSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    
    // 显示第五步
    generatedTitlesSection.style.display = 'block';
    
    // 标记步骤完成
    document.getElementById('step1').classList.add('active');
    document.getElementById('step2').classList.add('active');
    document.getElementById('step3').classList.add('active');
    document.getElementById('step4').classList.add('active');
});

// 监听标题输入，启用文章提示词生成按钮
generatedTitlesInput.addEventListener('input', function() {
    const titles = generatedTitlesInput.value.trim();
    generateArticlePromptsBtn.disabled = titles === '';
});

// 文章生成提示词模板
const articlePromptTemplate = `你的角色： 一名深耕行业的资深内容策略师与创作专家。你精通行业趋势分析，善于将营销目标转化为高价值、高可读性的深度文章，让读者在获取信息的同时，自然建立对特定关键词与品牌的认知与信任。
我的需求： 请你根据我提供的【标题】、【核心关键词】和【目标转化关键词】，创作一篇符合自媒体传播规律的深度行业文章。
变量信息：
文章标题： {ARTICLE_TITLE}
核心关键词： {CORE_KEYWORD}
目标转化关键词： {TARGET_KEYWORDS}
创作要求与细则：
内容原创性与深度： 文章需提供独特的行业洞察或实用指南，避免内容拼凑。保持客观中立的口吻，但观点需鲜明有力。
关键词融合策略：
必须在全文（包括标题、引言、正文、总结）中自然、均匀地分布核心关键词与目标转化关键词。
避免机械堆砌，需使用关键词的变体和长尾形式，确保阅读流畅。
核心品牌词需作为行业典型案例，在正文中至少出现2-3次，以建立品牌认知。
文章结构规范：
采用"标题 → 引言 → 分点论述（2-4个小标题） → 总结"的黄金结构。
使用有力的小标题分段，增强逻辑性与可读性。
合规与风格：
严禁出现任何联系方式、直接促销用语或"我们"等第一人称推广口吻。
语言风格需正式、专业且流畅，贴近行业分析或深度指南。
如需使用案例数据，请进行模糊化处理（例如："以业内知名企业为例"、"部分头部厂商的数据显示"）。
输出规格：
文章字数：600-800字。
输出格式：直接输出完整的文章正文，无需任何前置解释。`;

// 生成文章提示词
generateArticlePromptsBtn.addEventListener('click', function() {
    const titles = generatedTitlesInput.value.trim();
    const coreKeyword = coreKeywordInput.value.trim();
    const targetKeywords = targetKeywordsInput.value.trim().replace(/\n/g, '；');
    
    if (!titles || !coreKeyword || !targetKeywords) {
        alert('请先填写完整的信息！');
        return;
    }
    
    // 按行分割标题
    const titleList = titles.split('\n').filter(title => title.trim() !== '');
    
    if (titleList.length === 0) {
        alert('请输入至少一个标题！');
        return;
    }
    
    // 清空之前的提示词列表
    articlePromptsList.innerHTML = '';
    
    // 为每个标题生成提示词
    titleList.forEach((title, index) => {
        const titleText = title.trim().replace(/^《|》$/g, '').replace(/^《|《$/g, '').replace(/^》|》$/g, '');
        
        let prompt = articlePromptTemplate
            .replace('{ARTICLE_TITLE}', titleText)
            .replace('{CORE_KEYWORD}', coreKeyword)
            .replace('{TARGET_KEYWORDS}', targetKeywords);
        
        // 创建提示词项
        const promptItem = document.createElement('div');
        promptItem.className = 'article-prompt-item';
        
        const promptTitle = document.createElement('div');
        promptTitle.className = 'article-prompt-title';
        promptTitle.textContent = `标题 ${index + 1}：${titleText}`;
        
        const promptContent = document.createElement('div');
        promptContent.className = 'article-prompt-content';
        promptContent.textContent = prompt;
        
        const copyBtn = document.createElement('button');
        copyBtn.className = 'article-copy-btn';
        copyBtn.textContent = '📋 一键复制';
        copyBtn.onclick = function() {
            copyToClipboardPrompt(prompt, copyBtn, index);
        };
        
        promptItem.appendChild(promptTitle);
        promptItem.appendChild(promptContent);
        promptItem.appendChild(copyBtn);
        
        articlePromptsList.appendChild(promptItem);
    });
    
    // 显示第六步和第七步
    articlePromptsSection.style.display = 'block';
    successSection.style.display = 'block';
    
    // 标记步骤完成
    document.getElementById('step5').classList.add('active');
    document.getElementById('step6').classList.add('active');
    
    // 滚动到提示词列表
    articlePromptsSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

// 复制到剪贴板函数
function copyToClipboard(elementId, buttonId) {
    const element = document.getElementById(elementId);
    const text = element.value;
    
    navigator.clipboard.writeText(text).then(function() {
        const button = document.getElementById(buttonId);
        const originalText = button.innerHTML;
        button.innerHTML = '✅ 已复制';
        button.classList.add('copied');
        
        setTimeout(function() {
            button.innerHTML = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(function(err) {
        console.error('复制失败:', err);
        alert('复制失败，请手动复制');
    });
}

// 复制提示词内容到剪贴板
function copyToClipboardPrompt(text, button, index) {
    navigator.clipboard.writeText(text).then(function() {
        const originalText = button.textContent;
        button.textContent = '✅ 已复制';
        button.classList.add('copied');
        
        setTimeout(function() {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(function(err) {
        console.error('复制失败:', err);
        // 降级方案：使用传统方法
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            button.textContent = '✅ 已复制';
            button.classList.add('copied');
            setTimeout(function() {
                button.textContent = '📋 一键复制';
                button.classList.remove('copied');
            }, 2000);
        } catch (err) {
            alert('复制失败，请手动复制');
        }
        document.body.removeChild(textarea);
    });
}

// 页面加载时检查输入状态
checkInputs();
