
/* 정원 산책 — 콤팩트 쿼터뷰 도트(픽셀아트) 아바타 렌더러 v6 (26×30)
   · 3/4 쿼터뷰 2등신: 둥근 머리 + 아담한 몸통, 왼팔 뒤·오른팔 앞으로 뻗은 포즈
   · 1×2px 세로 눈 + 은은한 살구핑크 홍조 + 아주 옅은 2×1px 입(빨간 점 입 없음)
   · 따뜻한 다크 브라운(#382117) 1px 도트 아웃라인 · 밝은 머리/소품은 셀렉티브 아웃라인
   · 엄마 전용 헤어 5·의상 6 / 아빠 전용 헤어 5·의상 6 · 표정 4 · 모자 5 · 안경 4 · 소품 6 */
(function () {
  var P = window.PARENTS = window.PARENTS || {};
  var ART = P.ART = {};
  var W = 26, H = 30;
  var DATA = {
"shadow": {
"y": 28,
"rows": [
"........TTTTTTTTTTT.......",
".......ttttttttttttt......"
]
},
"head": {
"sp": {
"y": 5,
"rows": [
"..........SSSSSSS.........",
"........SSSSSSSSSSS.......",
".......SSSSSSSSSSSSS......",
".......SSSSSSSSSSSSS......",
".......SSSSSSSSSSSSSS.....",
".......SSSSSSSSSSSSSS.....",
".......SSSSSSSSSSSSSS.....",
".......SSSSSSSSSSSSsS.....",
".......SSSSSSSSSSSss......",
"........SSSSSSSSSss.......",
"..........SSSSSSs........."
]
},
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B"
}
},
"faces": {
"face_smile": {
"y": 10,
"rows": [
"..........E.....E.........",
"..........E.....E.........",
"........BB........B.......",
".............MM..........."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B"
}
},
"face_happy": {
"y": 10,
"rows": [
"..........E.....E.........",
".........E.E...E.E........",
"........BB........B.......",
".............RR...........",
".............MM..........."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"R": "#D6857C"
}
},
"face_wink": {
"y": 10,
"rows": [
"..........E.....E.........",
"..........E....EEE........",
"........BB........B.......",
".............MM..........."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B"
}
},
"face_heart": {
"y": 9,
"rows": [
".........R.R...R.R........",
".........RRR...RRR........",
"..........R.....R.........",
"........BB........B.......",
".............MM..........."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"R": "#E86A7C"
}
}
},
"hairs": {
"hair_m_cbob": {
"role": "mom",
"back": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHHHHHHHHH........",
"......HHHHHHHHHHHHHH......",
".....HHHHHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHHHH.....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....ddHHHHHHHHHHHHHHdd....",
".....ddHHHHHHHHHHHHdd.....",
"......ddHHHHHHHHHHdd......",
"........HHHHHHHHHH........"
]
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhHHHHHH........",
"......HHhhhHHHHHHHHH......",
".....HHhhhHHHHHHHHHHH.....",
".....HHhhHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHHHH.....",
".....ddHHHHHHHHHHHddd.....",
".....dddHHHHHHHHHHddd.....",
".....dddHH...H....Hdd.....",
".....ddHH..........HH.....",
".....ddHH..........dd.....",
".....Hddd..........HH.....",
".....ddd.................."
]
},
"pal": {
"H": "#8A5C3E",
"h": "#B27E5B",
"d": "#643E2B"
},
"soft": {
"h": "k"
}
},
"hair_m_wave": {
"role": "mom",
"back": {
"y": 2,
"rows": [
"..........HHHHHH..........",
".....dd.HHHHHHHHHH........",
"....ddHHHHHHHHHHHHHH......",
"....ddHHHHHHHHHHHHHHH.....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"...HHHHHHHHHHHHHHHHHHHH...",
"...HHHHHHHHHHHHHHHHHHHH...",
"...HHHHHHHHHHHHHHHHHHHH...",
"...HHHHHHHHHHHHHHHHHHHH...",
"...HHHHHHHHHHHHHHHHHHHH...",
"...ddHHHHHHHHHHHHHHHHHH...",
"..HddHHHHHHHHHHHHHHHHddH..",
"..HddHHHHHHHHHHHHHHHHddH..",
"..HddHHHHHHHHHHHHHHHHddd..",
"...HHHHHHHHHHHHHHHHHddd...",
"...HHHHHHHHHHHHHHHHHHdd...",
"...HHHHHHHHHHHHHHHHHddH...",
"....HHHHHHHHHHHHHHHddH....",
".....HHHHHHHHHHHHHddH.....",
"......HHHHHHHHHHHddH......"
]
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhHHHHHH........",
"......HHhhhHHHHHHHHH......",
".....HHhhhHHHHHHHHHHH.....",
"....HHhhhHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....ddHHHHHHHHHHHHHddd....",
"....dddHHHHHHHHHHHHddd....",
"....HHHHH....H.....HHH....",
"....HHHHH..........HHH....",
"....HHHH............dd....",
"....ddHH............Hdd...",
"....Hhhh...........HHHH...",
"....ddHHH...........Hdd...",
"....Hhhh............HHH...",
"....ddHHH..........Hddd...",
".....Hhhh..........HHH....",
".....ddHH...........dd....",
"......HHH...........HH....",
".......ddH.........Hdd...."
]
},
"pal": {
"H": "#9A5F3D",
"h": "#C1855B",
"d": "#6F4129"
},
"soft": {}
},
"hair_m_bun": {
"role": "mom",
"back": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHHHHHHHHH........",
"......HHHHHHHHHHHHHH......",
".....HHHHHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHHHH.....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....ddHHHHHHHHHHHHHHHH....",
"....ddHHHHHHHHHHHHHHHH....",
".....ddHHHHHHHHHHHHdHHH...",
"......HHHHHHHHHHHHdPPHHH..",
"...................PPddH..",
"...................HHddH..",
"....................HdH...",
".....................H...."
]
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhHHHHHH........",
"......HHhhhHHddHHHHH......",
".....HHhhhHHHdHHHHHHH.....",
".....HHHhhHHHdHHHHHHH.....",
".....HHHHHHHHdHHHHHHH.....",
".....HHHHHHHHdHHHHddd.....",
".....ddHHHHHHdHHHHddd.....",
".....ddHH..........HH.....",
".....ddH...........HH.....",
".....ddH...........dd.....",
".....HHH...........dd.....",
".....dd..................."
]
},
"pal": {
"H": "#7B5138",
"h": "#A06E4F",
"d": "#583725",
"P": "#E58A9B"
},
"soft": {}
},
"hair_m_bob": {
"role": "mom",
"back": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHHHHHHHHH........",
"......HHHHHHHHHHHHHH......",
".....HHHHHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHHHH.....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....ddHHHHHHHHHHHHHHHH....",
"....HddHHHHHHHHHHHHHdd....",
".....HHHHHHHHHHHHHHdd....."
]
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhHHHHHH........",
"......HHhhhHHHHHHHHH......",
".....HHhhhHHHHHHHHHHH.....",
".....HHhhHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHddd.....",
".....dddHHHHHHHHHHddd.....",
".....dddH..HH.HH...dd.....",
"....HddH...........Hdd....",
"....Hdd.............dd....",
"....HHH.............Hdd...",
"....HHH..............dd..."
]
},
"pal": {
"H": "#7E5A45",
"h": "#A67E63",
"d": "#5A3C2C"
},
"soft": {}
},
"hair_m_perm": {
"role": "mom",
"back": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHHHHHHHHH........",
"......HHHHHHHHHHHHHH......",
"....HHHHHHHHHHHHHHHHHH....",
"...HHHHHHHHHHHHHHHHHHHH...",
"..HHHHHHHHHHHHHHHHHHHHHH..",
"..HHHHHHHHHHHHHHHHHHHHHH..",
"..HHHHHHHHHHHHHHHHHHHHHH..",
"..HHHHHHHHHHHHHHHHHHHHHH..",
"..HHHHHHHHHHHHHHHHHHHHHH..",
"..dddHHHHHHHHHHHHHHHHHdd..",
"..dddHHHHHHHHHHHHHHHHddd..",
"...dddHHHHHHHHHHHHHHddd...",
"....dddHHHHHHHHHHHHddd....",
"......HHHHHHHHHHHHHH......"
]
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhHHHHHH........",
"......HHhhhHHHHHHHHH......",
".....HHhhhHHHHHHHHHHH.....",
".....HhhhHHHHHHHHHHHH.....",
"....hhHHHHHHHHHHHHHHH.....",
".....HHHHHHHHHHHHHdddd....",
".....HHHHHHHHHHHHHdddd....",
"....dddHH...HHHH..HHHH....",
"....ddHH...........HHHH...",
"....ddHH...........HHdd...",
"....ddHH...........Hdhh...",
".....HHH...........Hdd....",
"......HHH..........dd....."
]
},
"pal": {
"H": "#A97752",
"h": "#C99A72",
"d": "#7D5336"
},
"soft": {}
},
"hair_d_dandy": {
"role": "dad",
"back": {
"y": 6,
"rows": [
".....HH............HH.....",
".....HH............HH.....",
".....HH............HH....."
]
},
"front": {
"y": 2,
"rows": [
".........HHHHHHHH.........",
".......HHHHhhHHHHHH.......",
".....HddhhhHdHHHHHHHH.....",
".....ddHHHHHdhhhHHHHH.....",
".....ddHHHHHdHhhhhHHH.....",
".....HddHHHHdHHhhhhHH.....",
".....dddHHHHdHHHHHddd.....",
".....dddHHHHHHHHHHddd.....",
".....ddH.........HHHH.....",
".....HH............dd.....",
".....HH............dd....."
]
},
"pal": {
"H": "#4F3C34",
"h": "#71594B",
"d": "#362721"
},
"soft": {}
},
"hair_d_part": {
"role": "dad",
"back": {
"y": 6,
"rows": [
"....HHH............HHH....",
"....HHH............HHH....",
"....HHH............HHH....",
"....HHH............HHH...."
]
},
"front": {
"y": 2,
"rows": [
".........HHHHHHHH.........",
".......HHHhhhdHHHHH.......",
".....HHHhhhHHdHHHHHHH.....",
"....HHHhhhHHHdHHHHHHHH....",
"....HHHHHHHHHdhhHHHHHH....",
"....HHHHHHHHHdhhhhHHHH....",
"....ddddHHHHHdHHHHHddd....",
"....ddddHHHHHdHHHHHddd....",
".....dddH..........ddd....",
".....ddd...........ddd....",
".....ddH...........dd....."
]
},
"pal": {
"H": "#5C4437",
"h": "#7F6251",
"d": "#402E25"
},
"soft": {}
},
"hair_d_regent": {
"role": "dad",
"back": {
"y": 8,
"rows": [
".....HH............HH.....",
".....HH............HH....."
]
},
"front": {
"y": 1,
"rows": [
"..........HHHHHH..........",
"........HHhhhHHHHH........",
"......HHhhhHHHHHHHHH......",
".....HhhhHHHHHhhhHHHH.....",
".....HHHHHHHHHHhhhhHH.....",
".....HddHHHHHHHHhhhhH.....",
".....HddHHHHddHHHHHHH.....",
".....dddHHHHdddHHHddd.....",
".....dddHHHHHdddHHddd.....",
".....dd..........dddd.....",
".....HH............dd....."
]
},
"pal": {
"H": "#47342C",
"h": "#665046",
"d": "#2F211B"
},
"soft": {}
},
"hair_d_silver": {
"role": "dad",
"back": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHHHHHHHHH........",
"......HHHHHHHHHHHHHH......",
".....HHHHHHHHHHHHHHHH.....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....HHHHHHHHHHHHHHHHHH....",
"....ddHHHHHHHHHHHHHHdd....",
"....ddHHHHHHHHHHHHHHdd....",
".....ddHHHHHHHHHHHHdd.....",
"......HHHHHHHHHHHHdd......",
"........HHHHHHHHdd........"
]
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhHHHHHH........",
"......HHhhhHHHHHHHHH......",
".....HHhhhHHHHHHHHHHH.....",
"....hhhhhHHHHHHHHHHHHH....",
"....hhHHHHHHHHHHHHHHHH....",
"....hhdHHHHHHHHHHHdddd....",
"....dddHHHHHHHHHHHdddd....",
"....dddHH....H....ddd.....",
"....dddHH..........HHH....",
"....dddH...........dhh....",
"....HHHH...........dhh....",
".....HHH...........dd.....",
".....HHH..........ddd....."
]
},
"pal": {
"H": "#B9B3AD",
"h": "#DED8D2",
"d": "#8A837E"
},
"soft": {
"H": "o",
"h": "o",
"d": "o"
}
},
"hair_d_short": {
"role": "dad",
"back": {
"y": 30,
"rows": []
},
"front": {
"y": 2,
"rows": [
"..........HHHHHH..........",
"........HHhhhHHHHH........",
"......HHhhhHHHhhhHHH......",
".....HHhhhHHHHHhhhHHH.....",
".....HHHHHHHHHHHHHHHH.....",
".....dddHHHHHHHHHHHHH.....",
".....dddHHHHHHHHHHddd.....",
".....dddH..HH..HH.ddd.....",
".....dd............dd.....",
".....HH............dd....."
]
},
"pal": {
"H": "#3E322C",
"h": "#5C4B41",
"d": "#29201C"
},
"soft": {}
}
},
"outfits": {
"outfit_m_cardigan": {
"y": 15,
"rows": [
".........AAALLAAA.........",
".....AAAAAALAALAAAaaa.....",
".....AAAAPAAALAAAAaaa.....",
".....AAAAAYAAaAAPAaaa.....",
"......SSAAPAALAYAASS......",
"......SSAAAAAaAAAASS......",
"........pppppppppp........",
".......ppqppqppqppp.......",
".......qqqqqqqqqqqq.......",
"..........ZZ...ZZ.........",
"..........GG...GGG........",
"..........Gg...Ggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#9DC2A3",
"a": "#7FA787",
"L": "#FFF7EA",
"p": "#F5ECDC",
"q": "#DACAAE",
"P": "#F29FAF",
"Y": "#F7D36B"
}
},
"outfit_m_dress": {
"y": 15,
"rows": [
".........AAALLAAA.........",
".....AAAAAALAALAAAaaa.....",
".....AAAAAAAAAALAAaaa.....",
".....AAAALAAAAAAAAaaa.....",
"......SSAAAAAAAAAASS......",
"......SSPPPPPLPPPPSS......",
"........AAAAAAAAAA........",
".......AALAALAAALAA.......",
"......aaaaaaaaaaaaaa......",
"..........ZZ...ZZ.........",
"..........GG...GGG........",
"..........Gg...Ggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#BBA6DE",
"a": "#9C86C4",
"L": "#FFF8EF",
"p": "#F5ECDC",
"q": "#DACAAE",
"P": "#F3B6C4"
}
},
"outfit_m_apron": {
"y": 15,
"rows": [
".........AAALLAAA.........",
".....AAAAAALAALAAAaaa.....",
".....AAAAVVVVVVVVAaaa.....",
".....AAAAVVVVVVVVAaaa.....",
"......SSAVVWWWWVVASS......",
"......SSAVVWWWWVVASS......",
"........pVVVVVVVVp........",
".......ppvvvvvvvvpp.......",
".......qqqqqqqqqqqq.......",
"..........ZZ...ZZ.........",
"..........GG...GGG........",
"..........Gg...Ggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#A7B68D",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#EFE4D0",
"a": "#D8CAB2",
"L": "#FFF9F0",
"p": "#E6D9C2",
"q": "#D2C3A8",
"V": "#8E9E76",
"v": "#6F7F5A"
}
},
"outfit_m_knit": {
"y": 15,
"rows": [
".........AAALLAAA.........",
".....AAAAAaLAaLAaAaaa.....",
".....AAAAAaAaaaAaAaaa.....",
".....AAAAAaAAaAAaAaaa.....",
"......SSAAaAaaaAaASS......",
"......SSaaaaaaaaaaSS......",
"........pppppppppp........",
".......pppppppppppp.......",
".......qqqqqqqqqqqq.......",
"..........ZZ...ZZ.........",
"..........GG...GGG........",
"..........Gg...Ggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#F4EAD9",
"a": "#D9C7AC",
"L": "#FFF9EE",
"p": "#CBB79C",
"q": "#B39E80"
}
},
"outfit_m_trench": {
"y": 15,
"rows": [
".........aaLaaLaa.........",
".....AAAAAAALLAAAAaaa.....",
".....AAAAAALAALAAAaaa.....",
".....AAAAAAAAWAAAAaaa.....",
"......SSAAAAAWAAAASS......",
"......SSaaaaaWaaaaSS......",
"........AAAAAAAAAA........",
"........AAAAAAAAAA........",
".......qqqqqqqqqqqq.......",
"..........ZZ...ZZ.........",
"..........GG...GGG........",
"..........Gg...Ggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#6B4E36",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#D8B88C",
"a": "#B8956A",
"L": "#E8CBA1",
"p": "#F2E7D6",
"q": "#D9CAB2"
}
},
"outfit_m_home": {
"y": 15,
"rows": [
".........AAAAAAAA.........",
".....AAAAAALAALAAAaaa.....",
".....AAAAAALAALAAAaaa.....",
".....AAAAAAAAAAAAAaaa.....",
"......SSAAaaaaaaAASS......",
"......SSAAAAAAAAAASS......",
"........AAAAAAAAAA........",
"........AAAAAqAAAA........",
"........aaaaaqaaaa........",
"..........ZZ...ZZ.........",
"..........QQ...QQQ........",
"..........Qq...Qqq........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#F0B9BC",
"a": "#D89A9F",
"L": "#FFF5EC",
"p": "#F6DED2",
"q": "#E4C2B6",
"Q": "#E3A9AE"
}
},
"outfit_d_vest": {
"y": 15,
"rows": [
".........LLLLLLLL.........",
".....LLLAAAALLAAAALLL.....",
".....LLLAAAAAAAAAALLL.....",
".....LLLAAAALWAAAALLL.....",
"......SSAAAALLAAAASS......",
"......SSAAAALWAAAASS......",
"........aaaaaaaaaa........",
"........pppppppppp........",
"........pppp..pppp........",
"........qqqq..qqqq........",
"........GGGG..GGGG........",
"........gggg..gggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFF8E8",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#3F5476",
"a": "#2E405C",
"L": "#F6F4EF",
"p": "#5D5348",
"q": "#463E35"
}
},
"outfit_d_flannel": {
"y": 15,
"rows": [
".........AALAALAA.........",
".....AAAAALAALAALAaaa.....",
".....AAAAALAALAALAaaa.....",
".....AAAaaaaaaaaaaaaa.....",
"......SSAALAAWAALASS......",
"......SSaaaaaaaaaaSS......",
"........AALAAWAALA........",
"........pppppppppp........",
"........pppp..pppp........",
"........qqqq..qqqq........",
"........GGGG..GGGG........",
"........gggg..gggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#F6E3CE",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#B6534A",
"a": "#8E3A36",
"L": "#F0D8C4",
"p": "#5D5348",
"q": "#463E35"
}
},
"outfit_d_garden": {
"y": 15,
"rows": [
".........LLLLLLLL.........",
".....LLLAAAAAAAAAALLL.....",
".....LLLAAAAAAAAAALLL.....",
".....LLLAaaALWAaaALLL.....",
"......SSAaaALLAaaASS......",
"......SSAAAALWAAAASS......",
"........aaaaaaaaaa........",
"........pppppppppp........",
"........pppp..pppp........",
"........qqqq..qqqq........",
"........GGGG..GGGG........",
"........gggg..gggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#EADFC4",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#8C8D5C",
"a": "#6B6D43",
"L": "#F1EADB",
"p": "#7A5C43",
"q": "#5E4530"
}
},
"outfit_d_polo": {
"y": 15,
"rows": [
".........AALAALAA.........",
".....AAAAAAALLAAAAaaa.....",
".....AAAAAAAAWAAAAaaa.....",
".....AAAAAAAAaAAAAaaa.....",
"......SSAAAAAWAAAASS......",
"......SSAAAAAAAAAASS......",
"........aaaaaaaaaa........",
"........pppppppppp........",
"........pppp..pppp........",
"........qqqq..qqqq........",
"........GGGG..GGGG........",
"........gggg..gggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#F4F0E4",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#6D93B8",
"a": "#4E7399",
"L": "#5D84AB",
"p": "#CDB790",
"q": "#B39C76"
}
},
"outfit_d_corduroy": {
"y": 15,
"rows": [
".........AALAALAA.........",
".....AAAAAAAAAAAAAaaa.....",
".....AAAAAaAaWAaAaaaa.....",
".....AAAAAaAaAAaAaaaa.....",
"......SSAaaAaWAaaaSS......",
"......SSAaaAaAAaaaSS......",
"........aaaaaaaaaa........",
"........pppppppppp........",
"........pppp..pppp........",
"........qqqq..qqqq........",
"........GGGG..GGGG........",
"........gggg..gggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#E3C6A2",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#8C5F43",
"a": "#6E4933",
"L": "#9C6E50",
"p": "#4F5A48",
"q": "#3D4637"
}
},
"outfit_d_zip": {
"y": 15,
"rows": [
".........LLLLLLLL.........",
".....AAAAAAAAWAAAAaaa.....",
".....AAAAAAAaWaAAAaaa.....",
".....AAAAAAAAWAAAAaaa.....",
"......SSAaaAAWAaaASS......",
"......SSAAAAAWAAAASS......",
"........AAAAAWAAAA........",
"........pppppppppp........",
"........pppp..pppp........",
"........qqqq..qqqq........",
"........GGGG..GGGG........",
"........gggg..gggg........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#E8EDF2",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#8D9BA8",
"a": "#6E7C89",
"L": "#F4F1EA",
"p": "#5E5A57",
"q": "#454240"
}
}
},
"hats": {
"hat_none": {
"y": 30,
"rows": [],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B"
},
"soft": {}
},
"hat_straw": {
"y": 0,
"rows": [
"..........YYYYYY..........",
"........YYYYYYYYYY........",
".......yyyyyyyyyyyy.......",
".....YBBBBBBBBBBBBBBY.....",
"...YYyYYYYyYYYYyYYYYyYY...",
"...yyyyyyyyyyyyyyyyyyyy..."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#E08A96",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"Y": "#F3DC9C",
"y": "#D9BC7A"
},
"soft": {
"Y": "k",
"y": "k"
}
},
"hat_hood": {
"y": 0,
"rows": [
"..HHHHHH..HHHHHHH..HHHHHH.",
"..HHIIHHHHHHHHHHHHHHHIIHH.",
"..HIIIIHHHHHHHHHHHHHIIIIH.",
"..HHIIIHHHHHHHHHHHHHIIIHH.",
"...HHHHHHHHHHHHHHHHHHHHH..",
"...HdddHHHHHHHHHHHHHHHHH..",
"...dddHHHHHHHHHHHHHHHHdd..",
"...HHHHHHh.......hHHHHddd.",
"...HHHHHh.........hHHHddd.",
"...HHHHh...........hHHddd.",
"...HHHHh...........hHddd..",
"....HHHh...........hHddd..",
".....HHh...........hddd...",
"....ddHh...........hH.....",
".....ddd...........hdd....",
".......hhh.......ddd......",
".........hhhddddhh........"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"H": "#C8925D",
"h": "#DDAE82",
"d": "#A9764A",
"I": "#F0CBA3"
},
"soft": {
"H": "K",
"I": "K"
}
},
"hat_beret": {
"y": 0,
"rows": [
".............BBBK.........",
".........BBbbbbBBBBBB.....",
".......BbbbBBBBBBBBBBBB...",
".......BBBBBBBBBBBBBBBB...",
".......BBbbbbbbbbbbbBBB...",
"........bbbbbbbbbbbbbB....",
"...........BBBBBBBB......."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#B85C74",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"b": "#9E4860"
},
"soft": {}
},
"hat_flower": {
"y": 2,
"rows": [
"......GWWW................",
".......WYW................",
"....PPPWWW................",
"....PYP...................",
"...GPPPG..................",
"......G...................",
"...YYY....................",
"...YOY....................",
"...YYY...................."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFF6EA",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7FA77B",
"g": "#5E3D2B",
"P": "#F7B4C4",
"Y": "#F7D36B",
"O": "#EE9E58"
},
"soft": {
"W": "k"
}
}
},
"glasses": {
"glasses_none": {
"y": 30,
"rows": [],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B"
}
},
"glasses_round": {
"y": 9,
"rows": [
"........FFFFF.FFFFF.......",
".......F.....F.....F......",
".......F.....F.....F......",
"........FFFFF.FFFFF......."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"F": "#C79A45"
}
},
"glasses_square": {
"y": 9,
"rows": [
"........FFFFF.FFFFF.......",
".......FF...FFF...FF......",
"........F...F.F...F.......",
"........FFFFF.FFFFF......."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"F": "#4C3A30"
}
},
"glasses_sun": {
"y": 9,
"rows": [
"........FFFFF.FFFFF.......",
".......FFWFFFFFWFFFF......",
"........FFFFF.FFFFF.......",
"........FFFFF.FFFFF......."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#8C7C84",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"F": "#4B3E44"
}
}
},
"props": {
"prop_none": {
"y": 30,
"rows": [],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B"
}
},
"prop_watering": {
"y": 18,
"rows": [
"...................aaa..A.",
"..................AAAAAAAA",
"..................AAAAaaa.",
"..................LLALaaa.",
"..................AAAAAA..",
"..................aaaaaa.."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"A": "#7FAF8A",
"a": "#5E8F68",
"L": "#A9D3B3"
}
},
"prop_flower": {
"y": 16,
"rows": [
"......................WWW.",
"...................PPPWYW.",
"...................PYPWWW.",
"..................PPPP....",
"..................W.G..YY.",
"...................G.G.YY.",
"......................G...",
".....................G...."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFF2DC",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#5E8F63",
"g": "#5E3D2B",
"P": "#F7A9B8",
"Y": "#F6D26B"
}
},
"prop_book": {
"y": 20,
"rows": [
".................WWWWLLWWW",
".................WaaWLLaaW",
".................WaWWLLaWW",
".................LLLLLLLLL"
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFF7E8",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"L": "#E6D5B8",
"a": "#B9A88C"
}
},
"prop_basket": {
"y": 18,
"rows": [
"....................aa....",
"..................OaGRaG..",
".................AAAAAAAA.",
".................AAAAAAAA.",
".................AaaAaAaA.",
".................AAAAAAAA.",
".................aaaaaaaa."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#FCE3C4",
"s": "#EFC5A2",
"B": "#F3A99D",
"E": "#3A261A",
"W": "#FFFFFF",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#8DBF7E",
"g": "#5E3D2B",
"A": "#D9B27C",
"a": "#B58A54",
"O": "#F08A6E",
"R": "#E86A5A"
}
},
"prop_teacup": {
"y": 15,
"rows": [
"....................S.....",
".....................S....",
"...................S......",
"..........................",
"..................BBBBB...",
"..................WWPWWW..",
"..................WWWWWW..",
"..................LLLLL..."
],
"pal": {
"K": "#382117",
"k": "#5A3828",
"S": "#D9C4AE",
"s": "#EFC5A2",
"B": "#C98B62",
"E": "#3A261A",
"W": "#FFF8EE",
"M": "#D99E86",
"Z": "#FFF9EF",
"G": "#7C533A",
"g": "#5E3D2B",
"L": "#DCCBB6",
"P": "#E88A96"
}
}
},
"shadowVals": {
"T": "rgba(110,75,50,0.42)",
"t": "rgba(110,75,50,0.24)"
},
"outcol": {
"K": "#382117",
"k": "#5A3828",
"o": "#6E645C"
}
};

  /* 픽셀 격자 → SVG (같은 색이 이어진 가로 구간을 rect 하나로 합침 · crispEdges) */
  function pix(w, h, layers, cls) {
    var out = [];
    for (var li = 0; li < layers.length; li++) {
      var L = layers[li]; if (!L) continue;
      var rows = L.rows, ox = L.x || 0, oy = L.y || 0, pl = L.pal || {};
      for (var r = 0; r < rows.length; r++) {
        var line = rows[r], c = 0;
        while (c < line.length) {
          var ch = line.charAt(c);
          if (ch === '.' || ch === ' ') { c++; continue; }
          var st = c;
          while (c < line.length && line.charAt(c) === ch) c++;
          var fill = pl[ch];
          if (!fill) continue;
          out.push('<rect x="' + (ox + st) + '" y="' + (oy + r) + '" width="' + (c - st) + '" height="1" fill="' + fill + '"/>');
        }
      }
    }
    return '<svg class="pix ' + (cls || '') + '" viewBox="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + out.join('') + '</svg>';
  }
  ART.pix = pix;

  /* ── 레이어 합성 → 아웃라인 → 그림자 → SVG ── */
  var colCache = {};
  function composeAvatar(key, av) {
    key = key === 'dad' ? 'dad' : 'mom';
    av = av || {};
    var hairId = DATA.hairs[av.hair] && DATA.hairs[av.hair].role === key ? av.hair : (key === 'dad' ? 'hair_d_dandy' : 'hair_m_cbob');
    var outfitId = DATA.outfits[av.outfit] && (av.outfit.indexOf('outfit_' + (key === 'dad' ? 'd_' : 'm_')) === 0) ? av.outfit : (key === 'dad' ? 'outfit_d_vest' : 'outfit_m_cardigan');
    var Hd = DATA.hairs[hairId];
    var cacheKey = [key, hairId, outfitId, av.face || '', av.hat || '', av.glasses || '', av.prop || ''].join('|');
    if (colCache[cacheKey]) return colCache[cacheKey];

    var opaque = [], col = [], sc = [];
    for (var y = 0; y < H; y++) {
      opaque.push(new Array(W)); col.push(new Array(W)); sc.push(new Array(W));
      for (var x = 0; x < W; x++) { opaque[y][x] = false; col[y][x] = null; sc[y][x] = 'K'; }
    }
    function putLayer(sp, pal, soft, inheritSoft) {
      if (!sp || !sp.rows) return;
      var rows = sp.rows, y0 = sp.y || 0, p = pal || sp.pal || {}, sf = soft || sp.soft || {};
      for (var r = 0; r < rows.length; r++) {
        var line = rows[r], yy = y0 + r;
        if (yy < 0 || yy >= H) continue;
        for (var c = 0; c < line.length; c++) {
          var ch = line.charAt(c);
          if (ch === '.' || ch === ' ') continue;
          opaque[yy][c] = true;
          col[yy][c] = p[ch] || '#FF0000';
          sc[yy][c] = sf[ch] || (inheritSoft && Hd.soft[ch]) || 'K';
        }
      }
    }
    putLayer(Hd.back, Hd.pal, Hd.soft, true);
    var O = DATA.outfits[outfitId]; putLayer(O, O.pal, null, false);
    putLayer(DATA.head.sp, DATA.head.pal, null, false);
    var F = DATA.faces[av.face] || DATA.faces.face_smile; putLayer(F, F.pal, null, false);
    putLayer(Hd.front, Hd.pal, Hd.soft, true);
    var G = DATA.glasses[av.glasses]; if (G && G.rows) putLayer(G, G.pal, null, false);
    var HT = DATA.hats[av.hat]; if (HT && HT.rows) putLayer(HT, HT.pal, HT.soft, false);
    var PR = DATA.props[av.prop]; if (PR && PR.rows) putLayer(PR, PR.pal, null, false);

    /* 1px 도트 아웃라인 (셀렉티브: 밝은 머리·소품은 각 색상의 어두운 톤) */
    var snap = [];
    for (y = 0; y < H; y++) { snap.push(opaque[y].slice()); }
    for (y = 0; y < H; y++) {
      for (x = 0; x < W; x++) {
        if (snap[y][x]) continue;
        var ok = null;
        var nb = [[x - 1, y], [x, y - 1], [x + 1, y], [x, y + 1]];
        for (var i = 0; i < 4; i++) {
          var nx = nb[i][0], ny = nb[i][1];
          if (nx >= 0 && nx < W && ny >= 0 && ny < H && snap[ny][nx]) { ok = sc[ny][nx]; break; }
        }
        if (ok) { opaque[y][x] = true; col[y][x] = DATA.outcol[ok] || '#382117'; }
      }
    }
    /* 바닥 반투명 갈색 도트 타원 그림자 (빈 칸에만) */
    var sh = DATA.shadow, shrows = sh.rows, sy0 = sh.y;
    for (var r = 0; r < shrows.length; r++) {
      for (var c = 0; c < shrows[r].length; c++) {
        var ch = shrows[r].charAt(c), yy = sy0 + r;
        if (ch !== '.' && yy >= 0 && yy < H && !opaque[yy][c]) col[yy][c] = DATA.shadowVals[ch];
      }
    }
    /* SVG rect runs */
    var out = [];
    for (y = 0; y < H; y++) {
      x = 0;
      while (x < W) {
        var c0 = col[y][x];
        if (!c0) { x++; continue; }
        var st = x;
        while (x < W && col[y][x] === c0) x++;
        out.push('<rect x="' + st + '" y="' + y + '" width="' + (x - st) + '" height="1" fill="' + c0 + '"/>');
      }
    }
    colCache[cacheKey] = out.join('');
    return colCache[cacheKey];
  }

  ART.avatar = function (key, av, opts) {
    var inner = composeAvatar(key, av);
    return '<svg class="chibi ' + ((opts && opts.cls) || 'av-svg') + '" viewBox="0 0 ' + W + ' ' + H + '" shape-rendering="crispEdges" aria-hidden="true" focusable="false">' + inner + '</svg>';
  };

  ART.__validate = function () {
    var ERRORS = [];
    ['mom', 'dad'].forEach(function (role) {
      P.AVATAR_ITEMS.forEach(function (it) {
        if (it.role && it.role !== role) return;
        if (it.cat === 'hair' && !(DATA.hairs[it.id] && DATA.hairs[it.id].role === role)) ERRORS.push(role + ' missing hair art ' + it.id);
        if (it.cat === 'outfit' && !DATA.outfits[it.id]) ERRORS.push(role + ' missing outfit art ' + it.id);
      });
      for (var k in DATA.hairs) if (DATA.hairs[k].role === role && !P.getAvatarItem(k)) ERRORS.push('hair item missing in data ' + k);
      for (var o in DATA.outfits) if (P.getAvatarItem(o) === null) ERRORS.push('outfit item missing in data ' + o);
    });
    for (var f in DATA.faces) if (!P.getAvatarItem(f)) ERRORS.push('face missing ' + f);
    for (var h in DATA.hats) if (h !== 'hat_none' && !P.getAvatarItem(h)) ERRORS.push('hat missing ' + h);
    for (var g in DATA.glasses) if (g !== 'glasses_none' && !P.getAvatarItem(g)) ERRORS.push('glasses missing ' + g);
    for (var p in DATA.props) if (p !== 'prop_none' && !P.getAvatarItem(p)) ERRORS.push('prop missing ' + p);
    ['mom', 'dad'].forEach(function (role) {
      P.avatarItemsFor(role, 'hair').forEach(function (h) {
        P.avatarItemsFor(role, 'outfit').forEach(function (o) {
          try { ART.avatar(role, { hair: h.id, outfit: o.id, face: 'face_smile' }); } catch (e) { ERRORS.push('render ' + role + ' ' + h.id + '/' + o.id + ' :: ' + e.message); }
        });
      });
      ['face_smile', 'face_happy', 'face_wink', 'face_heart'].forEach(function (f) {
        ['hat_none', 'hat_straw', 'hat_hood', 'hat_beret', 'hat_flower'].forEach(function (ht) {
          try { ART.avatar(role, { hair: P.avatarItemsFor(role, 'hair')[0].id, outfit: P.avatarItemsFor(role, 'outfit')[0].id, face: f, hat: ht, glasses: 'glasses_round', prop: 'prop_watering' }); } catch (e2) { ERRORS.push('render combo ' + role + ' ' + f + '/' + ht + ' :: ' + e2.message); }
        });
      });
    });
    return ERRORS.slice(0, 30);
  };
  ART.__hairIds = {
    mom: Object.keys(DATA.hairs).filter(function (k) { return DATA.hairs[k].role === 'mom'; }),
    dad: Object.keys(DATA.hairs).filter(function (k) { return DATA.hairs[k].role === 'dad'; })
  };
  ART.__outfitIds = { mom: Object.keys(DATA.outfits).filter(function (k) { return k.indexOf('outfit_m_') === 0; }), dad: Object.keys(DATA.outfits).filter(function (k) { return k.indexOf('outfit_d_') === 0; }) };
  ART.__spriteSize = { w: W, h: H };
})();
