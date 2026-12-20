// ALGORA - Python darslari va mashqlari (100% O'zbek tilida)
// Savol turlari:
//  - 'mcq'   : Kod natijasini topish (Multiple choice)
//  - 'build' : Bo'sh joyni kod bloklari bilan to'ldirish
//  - 'fix'   : Kod yozish / xatoni tuzatish (Syntax fix)

const LESSONS = [
  {
    id: 1,
    slug: 'python-asoslari',
    title: 'Python asoslari',
    subtitle: 'print() va izohlar',
    icon: 'terminal',
    color: '#0ea5e9',
    xpReward: 40,
    theory: 'Python — sodda va tushunarli dasturlash tili. Ekranga matn chiqarish uchun print() funksiyasidan, izoh yozish uchun esa # belgisidan foydalanamiz.',
    questions: [
      {
        type: 'mcq',
        prompt: 'Quyidagi kod ekranga nima chiqaradi?',
        code: 'print("Salom, ALGORA!")',
        options: ['Salom, ALGORA!', '"Salom, ALGORA!"', 'print(Salom)', 'Xatolik chiqadi'],
        answer: 0,
        explanation: 'print() funksiyasi qo‘shtirnoq ichidagi matnni aynan o‘zidek ekranga chiqaradi.'
      },
      {
        type: 'build',
        prompt: 'Ekranga "Men Python o'rganyapman" matnini chiqaruvchi kodni yig'ing:',
        template: '____(____)',
        tokens: ['print', '"Men Python o'rganyapman"', 'echo', 'input'],
        answerTokens: ['print', '"Men Python o'rganyapman"'],
        explanation: 'Matnni chiqarish uchun print() va qo‘shtirnoq ichidagi matn kerak.'
      },
      {
        type: 'mcq',
        prompt: 'Pythonda bir qatorli izoh qaysi belgi bilan boshlanadi?',
        code: '# Bu izoh qatori
print(5 + 3)',
        options: ['#', '//', '<!--', '--'],
        answer: 0,
        explanation: 'Pythonda izohlar # belgisi bilan yoziladi va dastur ularni bajarmaydi.'
      },
      {
        type: 'fix',
        prompt: 'Sintaksis xatoni tuzating (qavs va qo'shtirnoqni to'g'ri yozing):',
        code: 'print("Salom dunyo"',
        placeholder: 'To'g'ri Python kodini yozing...',
        accepted: ['print("Salom dunyo")', "print('Salom dunyo')"],
        explanation: 'print() funksiyasida ochilgan qavs albatta yopilishi kerak: print("Salom dunyo")'
      }
    ]
  },
  {
    id: 2,
    slug: 'ozgaruvchilar',
    title: "O'zgaruvchilar va turlar",
    subtitle: 'int, str, float, bool',
    icon: 'box',
    color: '#8b5cf6',
    xpReward: 45,
    theory: 'O‘zgaruvchi — ma’lumot saqlovchi quti. Asosiy turlar: int (butun son), float (o‘nlik son), str (matn), bool (True/False).',
    questions: [
      {
        type: 'mcq',
        prompt: 'Quyidagi o'zgaruvchi qaysi ma'lumot turiga kiradi?',
        code: 'yosh = 16
print(type(yosh))',
        options: ["<class 'int'>", "<class 'str'>", "<class 'float'>", "<class 'bool'>"],
        answer: 0,
        explanation: '16 — butun son bo‘lgani uchun uning turi int (integer).'
      },
      {
        type: 'build',
        prompt: 'ism nomli o'zgaruvchiga "Ali" qiymatini biriktiring:',
        template: '____ ____ ____',
        tokens: ['ism', '=', '"Ali"', '==', 'Ali'],
        answerTokens: ['ism', '=', '"Ali"'],
        explanation: 'O‘zgaruvchiga qiymat berish uchun bitta tenglik (=) belgisi ishlatiladi.'
      },
      {
        type: 'mcq',
        prompt: 'Natijani toping:',
        code: 'narx = 12.5
print(narx * 2)',
        options: ['25.0', '25', '12.52', 'Xatolik'],
        answer: 0,
        explanation: 'float son bilan ko‘paytirish natijasi ham float (25.0) bo‘ladi.'
      },
      {
        type: 'fix',
        prompt: 'Matn turidagi qiymat xatosini tuzating:',
        code: 'shahar = Toshkent',
        placeholder: 'To'g'ri kodni yozing...',
        accepted: ['shahar = "Toshkent"', "shahar = 'Toshkent'", 'shahar="Toshkent"', "shahar='Toshkent'"],
        explanation: 'Matn (str) qiymatlari har doim qo‘shtirnoq ichida yozilishi shart.'
      }
    ]
  },
  {
    id: 3,
    slug: 'shart-operatorlari',
    title: 'Shart operatorlari',
    subtitle: 'if, elif, else',
    icon: 'git-branch',
    color: '#f59e0b',
    xpReward: 50,
    theory: 'Dastur qaror qabul qilishi uchun if (agar), elif (aks holda agar) va else (aks holda) operatorlaridan foydalanamiz.',
    questions: [
      {
        type: 'mcq',
        prompt: 'Quyidagi kod nima chiqaradi?',
        code: 'ball = 85
if ball >= 90:
    print("A")
elif ball >= 80:
    print("B")
else:
    print("C")',
        options: ['B', 'A', 'C', 'Hech narsa'],
        answer: 0,
        explanation: '85 >= 90 yolg‘on, lekin 85 >= 80 rost bo‘lgani uchun "B" chiqadi.'
      },
      {
        type: 'build',
        prompt: 'x soni 10 ga tengligini tekshiruvchi shartni tuzing:',
        template: '____ x ____ 10____',
        tokens: ['if', '==', ':', '=', 'for'],
        answerTokens: ['if', '==', ':'],
        explanation: 'Tenglikni tekshirish uchun == ishlatiladi va shart oxiriga ikki nuqta (:) qo‘yiladi.'
      },
      {
        type: 'mcq',
        prompt: 'Qaysi operator "teng emas" ma'nosini bildiradi?',
        code: 'if a ___ b:
    print("Har xil")',
        options: ['!=', '<>', '==', '!=='],
        answer: 0,
        explanation: 'Pythonda "teng emas" operatori != shaklida yoziladi.'
      },
      {
        type: 'fix',
        prompt: 'if qatoridagi sintaksis xatoni tuzating:',
        code: 'if yosh >= 18',
        placeholder: 'To'g'ri qatorni yozing...',
        accepted: ['if yosh >= 18:', 'if yosh>=18:'],
        explanation: 'Har bir if, elif va else qatori ikki nuqta (:) bilan tugashi shart.'
      }
    ]
  },
  {
    id: 4,
    slug: 'sikllar',
    title: 'Sikllar',
    subtitle: 'for va while',
    icon: 'repeat',
    color: '#10b981',
    xpReward: 55,
    theory: 'Biror amalni bir necha marta takrorlash uchun for (ma’lum marta) yoki while (shart bajarilguncha) sikllaridan foydalanamiz.',
    questions: [
      {
        type: 'mcq',
        prompt: 'range(3) necha marta aylanadi?',
        code: 'for i in range(3):
    print(i)',
        options: ['3 marta (0, 1, 2)', '3 marta (1, 2, 3)', '4 marta (0, 1, 2, 3)', 'Xatolik'],
        answer: 0,
        explanation: 'range(3) noldan boshlab 3 gacha (3 kirmaydi) sonlarni beradi: 0, 1, 2.'
      },
      {
        type: 'build',
        prompt: '0 dan 4 gacha sonlarni aylantiruvchi for siklini yig'ing:',
        template: '____ i ____ range(5):',
        tokens: ['for', 'in', 'while', 'of'],
        answerTokens: ['for', 'in'],
        explanation: 'Pythonda for sikli har doim "for o‘zgaruvchi in ketma-ketlik:" ko‘rinishida yoziladi.'
      },
      {
        type: 'mcq',
        prompt: 'Sikl ichida qaysi buyruq siklni darhol to'xtatadi?',
        code: 'for i in range(10):
    if i == 5:
        ____',
        options: ['break', 'stop', 'exit', 'continue'],
        answer: 0,
        explanation: 'break operatori sikldan darhol chiqib ketish uchun ishlatiladi.'
      },
      {
        type: 'fix',
        prompt: 'for siklidagi yetishmayotgan belgini qo'shing:',
        code: 'for son in range(4)',
        placeholder: 'To'g'ri qatorni yozing...',
        accepted: ['for son in range(4):', 'for son in range(4) :'],
        explanation: 'for sikli oxirida ikki nuqta (:) bo‘lishi majburiy.'
      }
    ]
  },
  {
    id: 5,
    slug: 'royxatlar-funksiyalar',
    title: "Ro'yxatlar va funksiyalar",
    subtitle: 'list va def',
    icon: 'layers',
    color: '#ec4899',
    xpReward: 65,
    theory: 'Ro‘yxat (list) bir nechta qiymatni [ ] ichida saqlaydi. Funksiya (def) esa kodni qayta ishlatish uchun nomlangan blokdir.',
    questions: [
      {
        type: 'mcq',
        prompt: 'Natijani toping:',
        code: 'mevalar = ["olma", "banan", "uzum"]
print(mevalar[0])',
        options: ['olma', 'banan', 'uzum', 'Xatolik'],
        answer: 0,
        explanation: 'Pythonda ro‘yxat indeksi 0 dan boshlanadi, shuning uchun mevalar[0] — "olma".'
      },
      {
        type: 'build',
        prompt: 'salom nomli funksiya e'lon qilish qatorini yig'ing:',
        template: '____ salom(____):',
        tokens: ['def', 'ism', 'func', 'function'],
        answerTokens: ['def', 'ism'],
        explanation: 'Pythonda yangi funksiya yaratish uchun def kalit so‘zi ishlatiladi.'
      },
      {
        type: 'mcq',
        prompt: 'Ro'yxat oxiriga yangi element qo'shish metodi qaysi?',
        code: 'sonlar = [1, 2]
sonlar.____(3)',
        options: ['append', 'add', 'push', 'insert_end'],
        answer: 0,
        explanation: 'Ro‘yxat oxiriga element qo‘shish uchun .append() metodidan foydalaniladi.'
      },
      {
        type: 'fix',
        prompt: 'Funksiya qiymat qaytarishi uchun xatoni tuzating:',
        code: 'def qosh(a, b):
    retrun a + b',
        placeholder: 'To'g'ri return qatorini yozing...',
        accepted: ['return a + b', 'return a+b', 'def qosh(a, b):
    return a + b'],
        explanation: 'Kalit so‘z to‘g‘ri yozilishi kerak: return (retrun emas).'
      }
    ]
  }
];
