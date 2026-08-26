/**
 * Tự động hóa Google Fireworks Counter
 * @param {number} threads - Số luồng chạy (mặc định: 20)
 */
async function autoFireworks(threads = 20) {
  const url = 'https://www.google.com/httpservice/retry/DelightCounterService/IncrementCounter?sourceid=opera&client=opera-gx&fmt=jspb&xsrf=AF5tSO7-AIPUHLWWc2nKxktr71DZyoTS9Q%3A1787757008664&msc=gwsrpc&opi=89978449';
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36 OPR/134.0.0.0',
    'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
    'Cookie': 'AEC=AdJVEavZu8zFYYuqwEJGSXfnfleNH02o0e81aMtudF806rRGqOUgRpCH0Q; NID=534=cHxWNgzJIwTcNk-5KwdR7fi_AGHbQDynpVHoa2w6lEhl-kDq0DwoRQO97pO4W-5MIbqBnMBfcMlwMJkwGIju48akUkbkXlzCRyGZG_7X8_MAgcRLhHSkKN7-MNQhe8LuBSDlRe-q5CG991SK3GEXOMdOlzwhA81-nSwQqWMpW8H7mjPEzTat91rtkVKOyYFleOFOMliLy71oypsioPdWNaMMQxpMJcCWDoBKxemZ1qTikJyPgkwtFTNtdAzL6dMxxPFHafspLfPjbvR13Ia7KhBiO3mfL2guQoQml-FeH-U0fslOZbPcapxZgDqwbdc-rzVM75sz4eJ0g6yh4i0jeA2Smng6hq6pL18qgZvRl872bQ-juEdr_pmOxjITUmfOcCh6QLXX-njrV1Pc7kCBQ0FQGIZHVlBtvDdOcvkix0717-rHgPetgqa4er4ycBzvH8wHVA9sANb_FSlIOoaEEydmzg3Sbp11Fad4b2rrt7YmwRnFICfHVj9ldoYFSUKv3uSyImJyzh9rmG6T-r9F5XYbLKudOvk-fwO3Dh4X5ZiBsSGstzDoZKW6pol637FR8zBu_Bvw0nXKCXrFg97jDjI2YXt8zLEibGZiovygS7N_Y4xrJvQ-UEKNeQbfYsVooJZVFUThR0aOUfgKPt5x-mskKNwCs2iZk2XV63BB0UsO0J3y9rbfajoj4RvqsrwtNEvG_1N1kDceecKdff49MCnVb66U1z9-ST6j0eSSNYZAPP4forDke9IYwcgjlqgtHzs6_bRgVUgOUQ33OlTk21Wp2AmmeGT725-X5vL3LViWGEKBOpK9XXVn-DeeDh_RORbM4O4O_9dm5a3227N1oECQH_KNizRzP1qmEDCNS3C1NQUoLjg_n3lzIfPtY3Lbm3uuNMEjRLma3nGZsx9auKZAaNnYf9ZrzLxXIFsylAzcJq753Nn51Rz3hQra081DzHk6nq0qNsMMEW9xApxvfZuM7l5xNf5CjemFgFKY10Wd5FFqO7C1f_B3w06vGhHIrG5oav4flbcwL82JG475i6CRA74O1q6qgUoCcn7Do8X16SqFC2f7nQA-QUOhP8CVZo8fAbMWqLpKeRuMDVlH8CcNeK3qiO2Dq30LlWGu4HGIU6B4oJS3_BNYWsnpgrco7TxkxN1XesN61FijaU0o4vnnG5BO6i1Nc3DuIKFiXiM50PB6BU0RtXGS4avX5UaGN-X2L4d3O6xSTytEJi6rK3udjjPFTuMoR7OFi5fzvdcuQZRCmP1TTbVIjiB9ftU1XueyxLz_9n6muqLXSKpaI76zNGu4XcS2Nxwgp05DvI4D1C14wZI-YikaLPc8zZcmkjQansS0cLSR22KFLkj3grvPQ1mbY0CyAIJXJJLTsB68dUnA6ZMs6vL7KPOcqkyOMrpsdXuY8LOdx0GCRVSok11hu_IDOoiYY1GFPZ2yThrPthx3d52l_5qk9RhUVr4-l__KgrJdwHMiqSWZ-oHelM9WDy-gYtnw8D1TT-VBl221r6qtRWDTE26MuI5nEvFuW68fBjjytSHJkg86x0k-Cumy8kJ0tFIj4ff9kgx_QDS8hygQ35Usl29fhv-DSj53hhekX5Ce6QznFprAf0VwKpMpQcXQ9S1lF6i1HDUq3m043mHW8_0ARwiFSCedNN7FshuMpsB0Ago6mb8xdxBs1zp6VJW6fFk4SYPZOsdqiigj3MrZN_AA_SA5mufMz2gNpF53sPQej5F8Td4ev6XwH6F3ti06nbt-nogrJL3DOfHnkhqCZDRZe0PIXucYLaHD4_jBIhYCdZkz9extuC42wnMCynhsCg4Icvl-WB8DRQ8TKdXeByWCRsGcONBBjpu7U8TTq83lZGBTJEHc9OIZdOvYWp-nZAQBVJbu-gf64CFTsyVkpbgOdR3SXK0t3CtBrqSPsL8yI_nMDw59Dhnuu7NiW6giCC-b; __Secure-ENID=35.SE=Z_8hwDMq2u6mCBKf8BT0eBr1fgxskbjqf2QMJOm7EEO7iyhZBqWPgv6Pyljf-q17etXXcgiIGXpC2afGH5O6REsGxWVK7Ni2JeGFPrXBFFGZ-OPt1svJdx4vx9qQQm8jzk6kxSHYYP6i--9_Hggk7GJ5ZeU75PRnYuBSiKmpgtiun7eGKle2swdlib4wtZZnIJAjzZLzuMsQNDTjqevO0pzM_7k84w7QM13np4uzFaNj4dDpOI31__LzvB4JJp8USoHWCN45b8tKN6kw2jCUktq791FwmNaLP0qPwEzohmoyxWk; SIDCC=AKEyXzVq0zz_iuNByAuE3eFf2w691j0d6g8lcxjKQwhm7000Czur4XoxGY6s07966f0FVHukPQ',
    'Origin': 'https://www.google.com',
    'Referer': 'https://www.google.com/'
  };
  const body = JSON.stringify([
    null, null, null, null,
    Array.from({ length: 20 }, () => [
      'COUNTER_TOOLTIP_championship_fireworks',
      'league_/g/11yps5bj6n_champion_/m/04b6sy',
      1
    ])
  ]);

  // 1. Biến thống kê
  let totalClicks = 0;
  let success = 0;
  let fail = 0;
  let running = true;
  const startTime = Date.now();

  // 2. Helper màu sắc ANSI
  const c = {
    cyan: s => `\x1b[36m${s}\x1b[0m`,
    green: s => `\x1b[32m${s}\x1b[0m`,
    yellow: s => `\x1b[33m${s}\x1b[0m`,
    red: s => `\x1b[31m${s}\x1b[0m`,
    bold: s => `\x1b[1m${s}\x1b[0m`,
    dim: s => `\x1b[90m${s}\x1b[0m`
  };

  // 3. Helper tính độ rộng & căn lề chính xác cho emoji
  const getWidth = str => [...String(str).replace(/\x1b\[[0-9;]*m/g, '')].reduce((w, ch) => {
    const cp = ch.codePointAt(0);
    if (cp === 0xfe0f || cp === 0xfe0e || cp === 0x200d) return w;
    return w + (cp >= 0x2300 && cp !== 0x25cf ? 2 : 1);
  }, 0);

  const pad = (str, width) => str + ' '.repeat(Math.max(0, width - getWidth(str)));
  const center = (str, width) => pad(' '.repeat(Math.max(0, Math.floor((width - getWidth(str)) / 2))) + str, width);

  // 4. Helper tạo khung thẻ bo tròn (Cards)
  const makeCard = (title, value, width = 26) => [
    c.cyan(`╭${'─'.repeat(width)}╮`),
    c.cyan('│') + pad(` ${title}`, width) + c.cyan('│'),
    c.cyan('│') + pad(`   ${value}`, width) + c.cyan('│'),
    c.cyan(`╰${'─'.repeat(width)}╯`)
  ];

  const makeFullCard = (text, width = 56) => [
    c.cyan(`╭${'─'.repeat(width)}╮`),
    c.cyan('│') + center(text, width) + c.cyan('│'),
    c.cyan(`╰${'─'.repeat(width)}╯`)
  ];

  const combineCards = (card1, card2) => card1.map((line, i) => `${line}  ${card2[i]}`).join('\n');

  // 5. Worker gửi request song song
  const worker = async () => {
    while (running) {
      try {
        const res = await fetch(url, { method: 'POST', headers, body });
        if (res.ok) {
          success++;
          totalClicks += 20;
        } else {
          fail++;
        }
      } catch {
        fail++;
      }
    }
  };

  // 6. Quản lý con trỏ terminal
  process.stdout.write('\x1b[?25l\x1b[2J');
  process.on('exit', () => process.stdout.write('\x1b[?25h'));

  // 7. Cập nhật Dashboard thời gian thực
  const timer = setInterval(() => {
    const elapsed = Math.max(0.1, (Date.now() - startTime) / 1000);
    const speed = Math.round(totalClicks / elapsed);
    const timeStr = `${Math.floor(elapsed / 60)}m ${Math.floor(elapsed % 60)}s`;

    const header = makeFullCard(c.bold(c.yellow('✨ GOOGLE FIREWORKS AUTOMATION ✨'))).join('\n');
    const row1 = combineCards(
      makeCard('💥 Tổng Clicks', c.bold(c.green(totalClicks.toLocaleString() + ' clicks'))),
      makeCard('🚀 Tốc Độ Bắn', c.bold(c.green(speed.toLocaleString() + ' c/s')))
    );
    const row2 = combineCards(
      makeCard('✅ Thành Công / Lỗi', `${c.green(success.toLocaleString())} OK • ${c.red(fail.toLocaleString())} Lỗi`),
      makeCard('⏰ Thời Gian & Luồng', `${c.yellow(timeStr)} • ${threads} Luồng`)
    );
    const footer = makeFullCard(`${c.green('●')} Đang chạy tự động... ${c.dim('• Nhấn [Ctrl + C] để dừng')}`).join('\n');

    process.stdout.write(`\x1b[H${header}\n${row1}\n${row2}\n${footer}\x1b[J`);
  }, 250);

  // 8. Báo cáo tổng kết khi dừng bằng Ctrl + C
  process.on('SIGINT', () => {
    running = false;
    clearInterval(timer);
    const elapsed = Math.max(0.1, (Date.now() - startTime) / 1000);
    const avgSpeed = Math.round(totalClicks / elapsed);

    console.clear();
    const summaryHeader = makeFullCard(c.bold(c.green('🎉 BÁO CÁO TỔNG KẾT TỰ ĐỘNG HÓA'))).join('\n');
    const row1 = combineCards(
      makeCard('✨ Tổng Số Clicks', c.bold(c.yellow(totalClicks.toLocaleString() + ' lần'))),
      makeCard('⚡ Tốc Độ Trung Bình', c.bold(c.green(avgSpeed.toLocaleString() + ' c/s')))
    );
    const row2 = combineCards(
      makeCard('✅ Kết Quả Requests', `${c.green(success.toLocaleString())} OK • ${c.red(fail.toLocaleString())} Lỗi`),
      makeCard('⏰ Tổng Thời Gian', c.cyan(elapsed.toFixed(1) + ' giây'))
    );

    console.log(`${summaryHeader}\n${row1}\n${row2}\n`);
    process.exit(0);
  });

  // Bắt đầu chạy các luồng
  const pool = [];
  for (let i = 0; i < threads; i++) {
    pool.push(worker());
  }
  return Promise.all(pool);
}

// Bắt đầu thực thi
autoFireworks();
