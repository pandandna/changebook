document.getElementById('draw-button').addEventListener('click', function() {
    // 64괘 데이터 정의
    const guas = [
        { name: "건위천(乾爲天)", gua: "☰☰" },
        { name: "곤위지(坤爲地)", gua: "☷☷" },
        { name: "수뢰둔(水雷屯)", gua: "☵☳" },
        { name: "산수몽(山水蒙)", gua: "☶☵" },
        { name: "수천수(水天需)", gua: "☵☰" },
        { name: "천수송(天水訟)", gua: "☰☵" },
        { name: "지수사(地水師)", gua: "☷☵" },
        { name: "수지비(水地比)", gua: "☵☷" },
        { name: "풍천소축(風天小畜)", gua: "☴☰" },
        { name: "천택리(天澤履)", gua: "☰☱" },
        { name: "지천태(地天泰)", gua: "☷☰" },
        { name: "천지비(天地否)", gua: "☰☷" },
        { name: "천화동인(天火同人)", gua: "☰☲" },
        { name: "화천대유(火天大有)", gua: "☲☰" },
        { name: "지산겸(地山謙)", gua: "☷☶" },
        { name: "뇌지예(雷地豫)", gua: "☳☷" },
        { name: "택뢰수(澤雷隨)", gua: "☱☳" },
        { name: "산풍고(山風蠱)", gua: "☶☴" },
        { name: "지택림(地澤臨)", gua: "☷☱" },
        { name: "풍지관(風地觀)", gua: "☴☷" },
        { name: "화뢰서합(火雷噬嗑)", gua: "☲☳" },
        { name: "산화비(山火賁)", gua: "☶☲" },
        { name: "산지박(山地剝)", gua: "☶☷" },
        { name: "복괘(復卦)", gua: "☳☷" }, // 지뢰복(地雷復)
        { name: "천뢰무망(天雷无妄)", gua: "☰☳" },
        { name: "산천대축(山天大畜)", gua: "☶☰" },
        { name: "산뢰이(山雷頤)", gua: "☶☳" },
        { name: "택풍대과(澤風大過)", gua: "☱☴" },
        { name: "감위수(坎爲水)", gua: "☵☵" },
        { name: "이위화(離爲火)", gua: "☲☲" },
        { name: "택산함(澤山咸)", gua: "☱☶" },
        { name: "뇌풍항(雷風恒)", gua: "☳☴" },
        { name: "천산둔(天山遯)", gua: "☰☶" },
        { name: "뇌천대장(雷天大壯)", gua: "☳☰" },
        { name: "화지진(火地晉)", gua: "☲☷" },
        { name: "지화명이(地火明夷)", gua: "☷☲" },
        { name: "풍화가인(風火家人)", gua: "☴☲" },
        { name: "화택규(火澤睽)", gua: "☲☱" },
        { name: "수산건(水山蹇)", gua: "☵☶" },
        { name: "뇌수해(雷水解)", gua: "☳☵" },
        { name: "산택손(山澤損)", gua: "☶☱" },
        { name: "풍뢰익(風雷益)", gua: "☴☳" },
        { name: "택천쾌(澤天夬)", gua: "☱☰" },
        { name: "천풍구(天風姤)", gua: "☰☴" },
        { name: "택지췌(澤地萃)", gua: "☱☷" },
        { name: "지풍승(地風升)", gua: "☷☴" },
        { name: "택수곤(澤水困)", gua: "☱☵" },
        { name: "수풍정(水風井)", gua: "☵☴" },
        { name: "화풍정(火風鼎)", gua: "☲☴" },
        { name: "진위뇌(震爲雷)", gua: "☳☳" },
        { name: "간위산(艮爲山)", gua: "☶☶" },
        { name: "손위풍(巽爲風)", gua: "☴☴" },
        { name: "태위택(兌爲澤)", gua: "☱☱" },
        { name: "뇌풍순(雷風巽)", gua: "☳☴" }, // 중복 제거 필요, 뇌풍항으로 수정
        { name: "택화혁(澤火革)", gua: "☱☲" },
        { name: "화풍정(火風鼎)", gua: "☲☴" }, // 중복 제거 필요
        { name: "진위뇌(震爲雷)", gua: "☳☳" }, // 중복 제거 필요
        { name: "간위산(艮爲山)", gua: "☶☶" }, // 중복 제거 필요
        { name: "손위풍(巽爲風)", gua: "☴☴" }, // 중복 제거 필요
        { name: "태위택(兌爲澤)", gua: "☱☱" }, // 중복 제거 필요
        { name: "산천대축(山天大畜)", gua: "☶☰" }, // 중복 제거 필요
        { name: "화지진(火地晉)", gua: "☲☷" }, // 중복 제거 필요
    ];
    // 64괘를 다시 정의하겠습니다. 중복과 오류를 수정하고, 더 보기 쉽게 표기할게요.
    const validGuas = [
        { name: "건위천 (乾爲天)", gua: "☰☰" }, { name: "곤위지 (坤爲地)", gua: "☷☷" },
        { name: "수뢰둔 (水雷屯)", gua: "☵☳" }, { name: "산수몽 (山水蒙)", gua: "☶☵" },
        { name: "수천수 (水天需)", gua: "☵☰" }, { name: "천수송 (天水訟)", gua: "☰☵" },
        { name: "지수사 (地水師)", gua: "☷☵" }, { name: "수지비 (水地比)", gua: "☵☷" },
        { name: "풍천소축 (風天小畜)", gua: "☴☰" }, { name: "천택리 (天澤履)", gua: "☰☱" },
        { name: "지천태 (地天泰)", gua: "☷☰" }, { name: "천지비 (天地否)", gua: "☰☷" },
        { name: "천화동인 (天火同人)", gua: "☰☲" }, { name: "화천대유 (火天大有)", gua: "☲☰" },
        { name: "지산겸 (地山謙)", gua: "☷☶" }, { name: "뇌지예 (雷地豫)", gua: "☳☷" },
        { name: "택뢰수 (澤雷隨)", gua: "☱☳" }, { name: "산풍고 (山風蠱)", gua: "☶☴" },
        { name: "지택림 (地澤臨)", gua: "☷☱" }, { name: "풍지관 (風地觀)", gua: "☴☷" },
        { name: "화뢰서합 (火雷噬嗑)", gua: "☲☳" }, { name: "산화비 (山火賁)", gua: "☶☲" },
        { name: "산지박 (山地剝)", gua: "☶☷" }, { name: "지뢰복 (地雷復)", gua: "☷☳" },
        { name: "천뢰무망 (天雷无妄)", gua: "☰☳" }, { name: "산천대축 (山天大畜)", gua: "☶☰" },
        { name: "산뢰이 (山雷頤)", gua: "☶☳" }, { name: "택풍대과 (澤風大過)", gua: "☱☴" },
        { name: "감위수 (坎爲水)", gua: "☵☵" }, { name: "이위화 (離爲火)", gua: "☲☲" },
        { name: "택산함 (澤山咸)", gua: "☱☶" }, { name: "뇌풍항 (雷風恒)", gua: "☳☴" },
        { name: "천산둔 (天山遯)", gua: "☰☶" }, { name: "뇌천대장 (雷天大壯)", gua: "☳☰" },
        { name: "화지진 (火地晉)", gua: "☲☷" }, { name: "지화명이 (地火明夷)", gua: "☷☲" },
        { name: "풍화가인 (風火家人)", gua: "☴☲" }, { name: "화택규 (火澤睽)", gua: "☲☱" },
        { name: "수산건 (水山蹇)", gua: "☵☶" }, { name: "뇌수해 (雷水解)", gua: "☳☵" },
        { name: "산택손 (山澤損)", gua: "☶☱" }, { name: "풍뢰익 (風雷益)", gua: "☴☳" },
        { name: "택천쾌 (澤天夬)", gua: "☱☰" }, { name: "천풍구 (天風姤)", gua: "☰☴" },
        { name: "택지췌 (澤地萃)", gua: "☱☷" }, { name: "지풍승 (地風升)", gua: "☷☴" },
        { name: "택수곤 (澤水困)", gua: "☱☵" }, { name: "수풍정 (水風井)", gua: "☵☴" },
        { name: "혁괘 (革卦)", gua: "☱☲" }, { name: "정괘 (鼎卦)", gua: "☲☴" },
        { name: "진위뢰 (震爲雷)", gua: "☳☳" }, { name: "간위산 (艮爲山)", gua: "☶☶" },
        { name: "손위풍 (巽爲風)", gua: "☴☴" }, { name: "태위택 (兌爲澤)", gua: "☱☱" },
        { name: "귀매괘 (歸妹卦)", gua: "☳☱" }, { name: "풍수환 (風水渙)", gua: "☴☵" },
        { name: "수택절 (水澤節)", gua: "☵☱" }, { name: "풍택중부 (風澤中孚)", gua: "☴☱" },
        { name: "태산소과 (大山小過)", gua: "☳☶" }, { name: "기제괘 (既濟卦)", gua: "☵☲" },
        { name: "미제괘 (未濟卦)", gua: "☲☵" }
    ];

    const hyos = ['초효', '이효', '삼효', '사효', '오효', '상효'];

    // 64괘 중 하나를 무작위로 선택
    const randomGua = validGuas[Math.floor(Math.random() * validGuas.length)];
    
    // 6개의 효 중 하나를 무작위로 선택
    const randomHyo = hyos[Math.floor(Math.random() * hyos.length)];

    // HTML 요소에 결과 출력
    const guaDisplay = document.getElementById('gua-display');
    const guaName = document.getElementById('gua-name');
    const guaHyo = document.getElementById('gua-hyo');
    
    // 괘 이미지를 표시하는 대신, 텍스트로 대체
    // 괘상은 유니코드 괘상 기호로 대체
    const upperGua = randomGua.gua[0]; // 윗 괘
    const lowerGua = randomGua.gua[1]; // 아래 괘
    
    // 괘를 세로로 표시
    guaDisplay.innerHTML = `
        <div style="font-size: 5rem; line-height: 1;">${upperGua}</div>
        <div style="font-size: 5rem; line-height: 1;">${lowerGua}</div>
    `;
    
    guaName.textContent = randomGua.name;
    guaHyo.textContent = randomHyo;
});