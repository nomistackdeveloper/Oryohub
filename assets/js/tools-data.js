/* ==========================================================================
   OryoHub Tools Catalog (assets/js/tools-data.js)
   Central registry for all calculators, converters, generators, checkers,
   and upcoming AI wrapper tools on oryohub.com.
   ========================================================================== */

(function (global) {
    "use strict";

    const ORYOHUB_TOOLS = [
        // =====================================================================
        // 1. Calculator Tools
        // =====================================================================
        {
            id: "bmi-calculator",
            name: "BMI Calculator",
            category: "calculator",
            categoryLabel: "Calculator",
            desc: "Calculate your Body Mass Index and check healthy weight ranges instantly.",
            url: "tools/bmi-calculator/",
            icon: "heart-pulse",
            color: "bg-rose-50 text-rose-600",
            tags: "health weight height fitness body mass index bmi",
            comingSoon: false
        },
        {
            id: "age-calculator",
            name: "Age Calculator",
            category: "calculator",
            categoryLabel: "Calculator",
            desc: "Find your exact age in years, months, weeks, and days from your date of birth.",
            url: "tools/age-calculator/",
            icon: "calendar",
            color: "bg-blue-50 text-blue-600",
            tags: "birthday dob years months weeks days exact age",
            comingSoon: false
        },
        {
            id: "loan-calculator",
            name: "Loan Calculator",
            category: "calculator",
            categoryLabel: "Calculator",
            desc: "Estimate monthly EMI payments, total interest, and amortization schedules.",
            url: "tools/loan-calculator/",
            icon: "landmark",
            color: "bg-emerald-50 text-emerald-600",
            tags: "emi mortgage finance interest bank monthly payment loan",
            comingSoon: false
        },
        {
            id: "salary-calculator",
            name: "Salary Calculator",
            category: "calculator",
            categoryLabel: "Calculator",
            desc: "Convert hourly, daily, monthly, and annual salaries with tax & deduction estimates.",
            url: "tools/salary-calculator/",
            icon: "wallet",
            color: "bg-teal-50 text-teal-600",
            tags: "income wage paycheck hourly monthly annual tax salary",
            comingSoon: false
        },

        // =====================================================================
        // 2. Converter Tools
        // =====================================================================
        {
            id: "image-to-pdf",
            name: "Image to PDF",
            category: "converter",
            categoryLabel: "Converter",
            desc: "Combine JPG, PNG, and WebP images into a single downloadable PDF document.",
            url: "tools/image-to-pdf/",
            icon: "file-image",
            color: "bg-orange-50 text-orange-600",
            tags: "jpg png webp photo image to pdf merge document",
            comingSoon: false
        },
        {
            id: "pdf-to-word",
            name: "PDF to Word",
            category: "converter",
            categoryLabel: "Converter",
            desc: "Extract text and convert PDF files into editable Word documents cleanly.",
            url: "tools/pdf-to-word/",
            icon: "file-text",
            color: "bg-sky-50 text-sky-600",
            tags: "docx doc extract text pdf to word converter",
            comingSoon: false
        },
        {
            id: "currency-converter",
            name: "Currency Converter",
            category: "converter",
            categoryLabel: "Converter",
            desc: "Convert between global currencies including USD, EUR, GBP, PKR, and INR.",
            url: "tools/currency-converter/",
            icon: "arrow-left-right",
            color: "bg-green-50 text-green-600",
            tags: "exchange rate money forex usd eur gbp pkr inr currency",
            comingSoon: false
        },
        {
            id: "unit-converter",
            name: "Unit Converter",
            category: "converter",
            categoryLabel: "Converter",
            desc: "Convert length, weight, temperature, area, speed, and digital storage units.",
            url: "tools/unit-converter/",
            icon: "ruler",
            color: "bg-indigo-50 text-indigo-600",
            tags: "measurement kg lbs meters feet celsius fahrenheit speed storage unit",
            comingSoon: false
        },

        // =====================================================================
        // 3. Generator Tools
        // =====================================================================
        {
            id: "password-generator",
            name: "Password Generator",
            category: "generator",
            categoryLabel: "Generator",
            desc: "Create strong, random, uncrackable passwords with custom length and symbols.",
            url: "tools/password-generator/",
            icon: "key-round",
            color: "bg-purple-50 text-purple-600",
            tags: "security random strong password generator symbols key",
            comingSoon: false
        },
        {
            id: "name-generator",
            name: "Name Generator",
            category: "generator",
            categoryLabel: "Generator",
            desc: "Generate creative brand names, usernames, and character names in one click.",
            url: "tools/name-generator/",
            icon: "sparkles",
            color: "bg-fuchsia-50 text-fuchsia-600",
            tags: "business brand username character name generator ideas",
            comingSoon: false
        },
        {
            id: "qr-code-generator",
            name: "QR Code Generator",
            category: "generator",
            categoryLabel: "Generator",
            desc: "Turn any URL, Wi-Fi login, or text into a high-resolution downloadable QR code.",
            url: "tools/qr-code-generator/",
            icon: "qr-code",
            color: "bg-slate-100 text-slate-800",
            tags: "barcode link scan url text png svg qr code generator",
            comingSoon: false
        },
        {
            id: "invoice-generator",
            name: "Invoice Generator",
            category: "generator",
            categoryLabel: "Generator",
            desc: "Create professional client invoices with tax calculations and export to PDF.",
            url: "tools/invoice-generator/",
            icon: "receipt",
            color: "bg-cyan-50 text-cyan-600",
            tags: "bill receipt freelance pdf business accounting invoice generator",
            comingSoon: false
        },

        // =====================================================================
        // 4. Checker Tools
        // =====================================================================
        {
            id: "plagiarism-checker",
            name: "Plagiarism Checker",
            category: "checker",
            categoryLabel: "Checker",
            desc: "Scan essays, articles, and assignments for duplicate sentences and originality.",
            url: "tools/plagiarism-checker/",
            icon: "file-search",
            color: "bg-amber-50 text-amber-600",
            tags: "duplicate content originality essay article plagiarism checker",
            comingSoon: false
        },
        {
            id: "grammar-checker",
            name: "Grammar Checker",
            category: "checker",
            categoryLabel: "Checker",
            desc: "Fix spelling mistakes, punctuation errors, and awkward phrasing automatically.",
            url: "tools/grammar-checker/",
            icon: "spell-check",
            color: "bg-lime-50 text-lime-600",
            tags: "spelling punctuation writing proofread english grammar checker",
            comingSoon: false
        },
        {
            id: "website-speed-checker",
            name: "Website Speed Checker",
            category: "checker",
            categoryLabel: "Checker",
            desc: "Analyze webpage load performance, response time, and optimization tips.",
            url: "tools/website-speed-checker/",
            icon: "gauge",
            color: "bg-red-50 text-red-600",
            tags: "seo performance page load test url website speed checker",
            comingSoon: false
        },
        {
            id: "youtube-thumbnail-downloader",
            name: "YouTube Thumbnail Downloader",
            category: "checker",
            categoryLabel: "Checker",
            desc: "Preview and download HD/4K thumbnails from any YouTube video URL.",
            url: "tools/youtube-thumbnail-downloader/",
            icon: "youtube",
            color: "bg-rose-50 text-rose-600",
            tags: "yt image hd 4k cover grabber video youtube thumbnail downloader",
            comingSoon: false
        },

        // =====================================================================
        // 5. AI Wrapper Tools (Future)
        // =====================================================================
        {
            id: "ai-resume-builder",
            name: "AI Resume Builder",
            category: "ai",
            categoryLabel: "AI Tool",
            desc: "Generate ATS-friendly resumes and tailored bullet points powered by AI.",
            url: "tools/ai-resume-builder/",
            icon: "file-user",
            color: "bg-violet-50 text-violet-600",
            tags: "cv resume job application artificial intelligence ai builder",
            comingSoon: true
        },
        {
            id: "ai-caption-builder",
            name: "AI Caption Builder",
            category: "ai",
            categoryLabel: "AI Tool",
            desc: "Create engaging Instagram, YouTube, and TikTok captions with smart hashtags.",
            url: "tools/ai-caption-builder/",
            icon: "wand-2",
            color: "bg-pink-50 text-pink-600",
            tags: "social media instagram tiktok youtube hashtags captions ai builder",
            comingSoon: true
        }
    ];

    global.ORYOHUB_TOOLS = ORYOHUB_TOOLS;
    global.TOOLS = ORYOHUB_TOOLS;
})(window);
