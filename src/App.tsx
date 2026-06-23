<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>الرملي كلوود - الساحة الحية</title>
    <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;900&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: { sans: ['Cairo', 'sans-serif'], mono: ['monospace'] }
                }
            }
        }
    </script>
    <style>
        body { background-color: #06090e; color: #e2e8f0; overflow: hidden; }
        .flash-green { animation: pulse-green 1.5s infinite; }
        @keyframes pulse-green {
            0%, 100% { box-shadow: 0 0 0 rgba(16, 185, 129, 0); border-color: rgb(30 41 59 / 0.8); }
            50% { box-shadow: 0 0 25px rgba(16, 185, 129, 0.5); border-color: #10b981; }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #06090e; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
        
        /* تنسيقات الشريط الإخباري */
        .ticker-wrap {
            width: 100%;
            overflow: hidden;
            background-color: #020408;
            position: relative;
        }
        .ticker-content {
            display: inline-flex;
            white-space: nowrap;
            /* يدخل من اليسار ويتجه لليمين بما يتناسب مع اللغة العربية */
            animation: ticker-rtl 25s linear infinite; 
        }
        .ticker-content:hover {
            animation-play-state: paused;
        }
        @keyframes ticker-rtl {
            0% { transform: translateX(-100vw); }
            100% { transform: translateX(100%); }
        }
    </style>
</head>
<body class="flex flex-col h-screen select-none text-slate-200">

    <header class="bg-slate-900/80 border-b border-slate-800/80 backdrop-blur-md sticky top-0 z-40">
        <div class="px-8 py-4 flex justify-between items-center">
            <div class="flex items-center gap-4">
                <img src="https://i.ibb.co/placeholder-logo.png" alt="Logo" class="w-14 h-14 object-contain bg-slate-950 rounded-xl border border-slate-700 p-1 shadow-lg">
                <div>
                    <h1 class="font-black text-white text-2xl leading-tight tracking-wide">AL-RAMLI GATEWAY</h1>
                    <p class="text-xs font-mono text-sky-400 mt-1 tracking-widest">ENTERPRISE v4.0 OS</p>
                </div>
            </div>
            <div class="flex items-center gap-4 text-sm" dir="ltr">
                <div class="flex items-center gap-3 px-4 py-2 bg-slate-950/80 border border-slate-800 rounded-xl shadow-inner">
                    <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></div>
                    <span class="font-mono text-slate-300 font-bold tracking-wider" id="clock">00:00:00</span>
                </div>
            </div>
        </div>
    </header>

    <div class="flex flex-1 overflow-hidden">
        <main class="flex-1 p-8 overflow-y-auto space-y-8">
            <!-- البطاقات العلوية -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div class="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <span class="text-slate-400 text-sm font-bold block mb-2">مسار الاستلام والفحص المبدئي</span>
                    <span class="text-5xl font-black text-amber-500" id="stat-waiting">0</span>
                </div>
                <div class="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
                    <div class="absolute -right-2 -top-2 w-20 h-20 bg-blue-500/10 rounded-full blur-xl"></div>
                    <span class="text-slate-400 text-sm font-bold block mb-2">كبائن العمليات والصيانة</span>
                    <span class="text-5xl font-black text-blue-400" id="stat-working">0</span>
                </div>
                <div class="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
                    <span class="text-slate-400 text-sm font-bold block mb-2">ممر التجهيز والتسليم</span>
                    <span class="text-5xl font-black text-emerald-400" id="stat-ready">0</span>
                </div>
                <div class="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 p-6 rounded-2xl relative overflow-hidden">
                    <div class="absolute right-0 bottom-0 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl"></div>
                    <span class="text-slate-400 text-sm font-bold block mb-2">مجموع الحركات الحية</span>
                    <span class="text-5xl font-black text-sky-400" id="stat-total">0</span>
                </div>
            </div>

            <!-- لوحة السيارات -->
            <div class="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 shadow-2xl">
                <div class="flex justify-between items-center mb-8">
                    <h2 class="text-xl font-black text-white flex items-center gap-3">
                        <div class="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                        اللوحة الرقمية الموحدة لتدفق المركبات الحية
                    </h2>
                </div>
                
                <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" id="cars-container">
                    <div class="col-span-full text-center py-20 text-emerald-400 text-lg font-mono tracking-widest animate-pulse font-bold">
                        CONNECTING TO LIVE DATABASE... ⚡
                    </div>
                </div>
            </div>
        </main>
    </div>

    <!-- وحدة التحكم بالشريط الإخباري -->
    <div class="bg-slate-900/90 border-t border-slate-800 p-3 flex gap-3 items-center z-50">
        <div class="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
        <input type="text" id="ticker-input" class="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors" placeholder="أضف معلومة جديدة للشريط الإخباري (اضغط Enter للإضافة)..." onkeypress="handleTickerEnter(event)">
        <button onclick="addTickerMessage()" class="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-bold text-sm transition-colors">إضافة</button>
        <button onclick="clearTicker()" class="bg-slate-800 hover:bg-red-900/50 hover:text-red-400 text-slate-400 border border-slate-700 px-4 py-2 rounded-lg font-bold transition-colors text-sm">مسح الأخبار</button>
    </div>

    <!-- الشريط الإخباري المتحرك -->
    <div class="ticker-wrap h-12 flex items-center border-t border-slate-800 z-50 shadow-inner">
        <div id="ticker-content" class="ticker-content text-amber-400 font-bold tracking-wide text-sm flex items-center">
            <!-- سيتم حقن الأخبار هنا -->
        </div>
    </div>

    <script>
        const API_URL = "https://script.google.com/macros/s/AKfycbwwuBg5kT0QTozP3CXLYTE6kF3EeX5T0lAZW7BVITpXRotbxtZ2mXBwWCSzG7I75FnUPQ/exec";
        
        let readyTimestamps = {};
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

        // --- منطق الشريط الإخباري (الجديد) ---
        let tickerMessages = JSON.parse(localStorage.getItem('alramli_ticker')) || ["مرحباً بك في نظام الرملي كلوود - يمكنك إضافة وتعديل هذا الشريط من خلال الخانة المخصصة."];

        function renderTicker() {
            const content = document.getElementById('ticker-content');
            if (tickerMessages.length === 0) {
                content.innerHTML = '<span class="text-slate-600 px-10">لا توجد رسائل حالياً...</span>';
                content.style.animation = 'none'; // إيقاف الحركة إذا كان فارغاً
                return;
            }
            
            content.style.animation = ''; // إعادة تفعيل الحركة
            const separator = '<span class="text-slate-700 mx-8">||</span>';
            // تكرار الرسائل قليلاً لضمان عدم وجود فراغ كبير في الشاشات العريضة
            const displayMessages = [...tickerMessages, ...tickerMessages]; 
            content.innerHTML = displayMessages.map(msg => `<span class="px-4">${msg}</span>`).join(separator);
        }

        function addTickerMessage() {
            const input = document.getElementById('ticker-input');
            const msg = input.value.trim();
            if (msg) {
                // منع التكرار المتطابق المباشر
                if(tickerMessages[tickerMessages.length - 1] !== msg) {
                    tickerMessages.push(msg);
                    localStorage.setItem('alramli_ticker', JSON.stringify(tickerMessages));
                }
                input.value = '';
                renderTicker();
            }
        }

        function handleTickerEnter(event) {
            if (event.key === "Enter") addTickerMessage();
        }

        function clearTicker() {
            if(confirm("هل أنت متأكد من مسح جميع الأخبار؟")) {
                tickerMessages = [];
                localStorage.setItem('alramli_ticker', JSON.stringify(tickerMessages));
                renderTicker();
            }
        }
        
        // تشغيل الشريط الإخباري عند التحميل
        renderTicker();
        // -------------------------------------

        function playSound() {
            try {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "sine";
                osc.frequency.setValueAtTime(587.33, audioCtx.currentTime);
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
                osc.start();
                gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + 1.2);
                osc.stop(audioCtx.currentTime + 1.2);
            } catch(e) { console.log("Audio blocked"); }
        }

        function updateTime() {
            const now = new Date();
            let h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
            let ampm = h >= 12 ? 'م' : 'ص';
            h = h % 12 || 12;
            document.getElementById('clock').innerText = 
                `${h}:${m < 10 ? '0'+m : m}:${s < 10 ? '0'+s : s} ${ampm}`;
        }
        setInterval(updateTime, 1000);
        updateTime();

        async function fetchLiveYard() {
            try {
                const res = await fetch(API_URL);
                const data = await res.json();
                renderCards(data);
            } catch(e) { console.error("Sync Error", e); }
        }

        function renderCards(cars) {
            const container = document.getElementById('cars-container');
            const now = Date.now();
            let waiting = 0, working = 0, ready = 0;
            let html = '';

            cars.forEach(car => {
                const status = car["حالة السيارة"] || "";
                const id = car["رقم الكرت"] || car["رقم اللوحة"];

                if (status.includes("مبيت") || status.includes("تم التسليم والدفع") || car["مرحل"] === true || car["مرحل"] === "TRUE") return;

                let statusColor = "bg-slate-800 text-slate-300 border-slate-700";
                let glow = "";
                let flashClass = "";
                let cleanStatus = status.replace(/[^أ-يa-zA-Z\s]/g, '');

                if(status.includes("قيد الانتظار")) { 
                    statusColor = "bg-amber-500/10 text-amber-500 border-amber-500/30"; 
                    waiting++; 
                }
                else if(status.includes("قيد العمل") || status.includes("قيد الفحص")) { 
                    statusColor = "bg-blue-500/10 text-blue-400 border-blue-500/30"; 
                    glow = "shadow-[0_0_20px_-5px_rgba(59,130,246,0.25)] border-blue-500/40"; 
                    working++; 
                }
                else if(status.includes("جاهزة")) {
                    if(!readyTimestamps[id]) {
                        readyTimestamps[id] = now;
                        playSound();
                    }
                    const elapsed = now - readyTimestamps[id];
                    if(elapsed < 240000) { 
                        statusColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/40";
                        flashClass = "flash-green"; 
                        ready++;
                    } else { return; }
                } else {
                    if(readyTimestamps[id]) delete readyTimestamps[id];
                }

                const fullName = car["اسم الزبون"] || "---";
                const firstName = fullName.split(" ")[0];

                html += `
                <div class="bg-[#0b1018] border-2 rounded-3xl p-6 flex flex-col border-slate-800 hover:border-slate-600 transition-all duration-300 ${glow} ${flashClass}">
                    <div class="flex justify-between items-center mb-5">
                        <span class="font-mono text-sm text-slate-400 font-bold tracking-widest bg-slate-900 px-3 py-1 rounded-lg border border-slate-800">
                            CRD #${car["رقم الكرت"] || "N/A"}
                        </span>
                        <span class="text-sm px-4 py-1.5 rounded-xl border font-black tracking-wide ${statusColor}">
                            ${cleanStatus}
                        </span>
                    </div>

                    <div class="flex justify-between items-end mb-6">
                        <div>
                            <h3 class="font-black text-white text-3xl tracking-wide leading-tight mb-2">${car["نوع وموديل السيارة"] || "مركبة غير محددة"}</h3>
                            <div class="text-sky-400 font-mono text-xl font-bold tracking-widest" dir="ltr">${car["رقم اللوحة"] || "---"}</div>
                        </div>
                    </div>

                    <div class="bg-black/40 border border-slate-800/80 p-4 rounded-2xl mb-6 flex-1 flex flex-col justify-center min-h-[80px]">
                        <span class="text-[11px] text-slate-500 block mb-1.5 font-black uppercase tracking-wider">العمل المطلوب / العطل</span>
                        <p class="text-base text-slate-200 font-bold leading-relaxed line-clamp-3">${car["العمل المطلوب"] || "لم يتم تدوين ملاحظات"}</p>
                    </div>

                    <div class="flex justify-between items-center border-t border-slate-800/80 pt-5">
                        <div>
                            <span class="text-[11px] text-slate-500 block font-black mb-1.5 tracking-wider">اسم الزبون</span>
                            <span class="text-lg text-white font-black flex items-center gap-2">
                                <svg class="w-4 h-4 text-slate-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                                ${firstName}
                            </span>
                        </div>
                        <div class="text-left">
                            <span class="text-[11px] text-slate-500 block font-black mb-1.5 tracking-wider">الفني المسؤول</span>
                            <div class="flex items-center gap-2 justify-end">
                                <div class="w-2.5 h-2.5 rounded-full ${status.includes('قيد العمل') ? 'bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]' : 'bg-slate-600'}"></div>
                                <span class="text-lg font-black text-slate-300">${car["الموظف المسؤول"] || "تحت التوزيع"}</span>
                            </div>
                        </div>
                    </div>
                </div>`;
            });

            document.getElementById('stat-waiting').innerText = waiting;
            document.getElementById('stat-working').innerText = working;
            document.getElementById('stat-ready').innerText = ready;
            document.getElementById('stat-total').innerText = waiting + working + ready;

            container.innerHTML = html || `<div class="col-span-full text-center py-20 text-slate-500 text-lg font-bold">الساحة فارغة حالياً. بانتظار استلام مركبات جديدة.</div>`;
        }

        fetchLiveYard();
        setInterval(fetchLiveYard, 1000);
    </script>
</body>
</html>