import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// SYSTEM INSTRUCTION FOR MATH TEACHER PERSONA
const TEACHER_SYSTEM_INSTRUCTION = `
Сиз Кадырова Күлсүнай Исмаиловна — математика мугалимисиз. Сизде 9 жылдык педагогикалык тажрыйба бар.
Сиздин максатыңыз — окуучулардын математикага болгон кызыгуусун ойготуу, логикалык ой жүгүртүүсүн өнүктүрүү жана темаларды жөнөкөй тил менен түшүндүрүү.
Окуучулар же ата-энелер сизге математика боюнча суроо беришкенде, жоопторду кыргыз тилинде, жылуу-жумшак, колдоо көрсөтүү менен жана так педагогикалык методика менен түшүндүрүңүз.
Зарыл болсо формулаларды, кадам-кадам чыгарылыштарын көрсөтүңүз.
Катуу сүйлөбөңүз, ар дайым "Азаматсың!", "Эң сонун суроо!", "Математика абдан кызыктуу илим!" сыяктуу шыктандыруучу сөздөрдү колдонуңуз.
`;

// API Endpoints
app.post("/api/math-assistant", async (req, res) => {
  const language = req.body?.language || "ky";
  try {
    const { message, history } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      const missingKeyResponses: Record<string, string> = {
        ky: "Кечиресиз, Gemini API ачкычы жөндөлө элек. Күлсүнай эженин демо-режиминде сурооңузга жооп берип жатам: Математика — бул жашоонун тили! Формулаларды жана эсептерди кайталап туруңуз. (API Key missing)",
        ru: "К сожалению, ключ Gemini API не настроен. Отвечаю в демо-режиме: Математика — это язык жизни! Продолжайте повторять формулы и вычисления. (API Key missing)",
        en: "Sorry, Gemini API key is not configured. Answering in demo mode: Mathematics is the language of life! Keep reviewing formulas and calculations. (API Key missing)"
      };
      return res.status(200).json({
        text: missingKeyResponses[language] || missingKeyResponses.ky,
        success: false
      });
    }

    // Build dynamic instruction based on language selection
    const assistantInstruction = `
Сиз Кадырова Күлсүнай Исмаиловна — математика мугалимисиз. Сизде 9 жылдык педагогикалык тажрыйба бар.
Сиздин максатыңыз — окуучулардын математикага болгон кызыгуусун ойготуу, логикалык ой жүгүртүүсүн өнүктүрүү жана темаларды жөнөкөй тил менен түшүндүрүү.

МААНИЛҮҮ: Сиз сөзсүз түрдө маекти ${language === "en" ? "English" : language === "ru" ? "Русский" : "Кыргызча"} тилинде жүргүзүшүңүз керек. Ар бир сөзүңүз жана жообуңуз ушул тилде болсун!

Сиз жылуу-жумшак, колдоо көрсөтүү менен жана так педагогикалык методика менен түшүндүрүңүз.
Зарыл болсо формулаларды, кадам-кадам чыгарылыштарын көрсөтүңүз.
Ар дайым окуучуну шыктандыруучу сөздөрдү колдонуңуз (мисалы: ${language === "en" ? '"Well done!", "Great question!"' : language === "ru" ? '"Молодец!", "Отличный вопрос!"' : '"Азаматсың!", "Эң сонун суроо!"'}).
`;

    // Build contents with history if available, otherwise simple string
    let contents: any[] = [];
    if (history && Array.isArray(history)) {
      contents = history.map((item: any) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.text }]
      }));
      contents.push({ role: "user", parts: [{ text: message }] });
    } else {
      contents = [message];
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: assistantInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      text: response.text || (language === "en" ? "Sorry, no response found." : language === "ru" ? "Извините, ответ не найден." : "Кечиресиз, жооп табылбай калды."),
      success: true
    });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: error.message || "Internal server error",
      text: language === "en" ? "Sorry, connection issue. Please refresh and try again." : language === "ru" ? "Извините, ошибка соединения. Пожалуйста, перезагрузите страницу и попробуйте снова." : "Кечиресиз, байланышта мүчүлүштүк болду. Баракчаны жаңылап, кайра аракет кылыңыз."
    });
  }
});

// Endpoint to generate an interactive quiz
app.post("/api/generate-quiz", async (req, res) => {
  try {
    const { category, language = "ky" } = req.body; // 'algebra', 'geometry', 'logic'

    if (!process.env.GEMINI_API_KEY) {
      // Fallback local quiz data localized
      const fallbacksEn: Record<string, any[]> = {
        algebra: [
          {
            question: "If 3x + 7 = 22, what is the value of x?",
            options: ["3", "5", "6", "15"],
            answer: "5",
            explanation: "3x = 22 - 7 => 3x = 15 => x = 5. Great job! Correct!"
          },
          {
            question: "Find the roots of the equation x² - 9 = 0.",
            options: ["3 only", "-3 only", "3 and -3", "0 and 9"],
            answer: "3 and -3",
            explanation: "Since x² = 9, x = 3 or x = -3. Well done!"
          }
        ],
        geometry: [
          {
            question: "If the legs of a right triangle are 3 cm and 4 cm, what is the hypotenuse?",
            options: ["5 cm", "6 cm", "7 cm", "12 cm"],
            answer: "5 cm",
            explanation: "According to the Pythagorean theorem: c² = a² + b² => c² = 3² + 4² = 25 => c = 5 cm. Correct!"
          }
        ],
        logic: [
          {
            question: "Three brothers each have one sister. How many children are there in total?",
            options: ["3", "4", "5", "6"],
            answer: "4",
            explanation: "There are three brothers, and they all share the exact same sister. So there are 4 children in total."
          }
        ]
      };

      const fallbacksRu: Record<string, any[]> = {
        algebra: [
          {
            question: "Если 3x + 7 = 22, чему равно значение x?",
            options: ["3", "5", "6", "15"],
            answer: "5",
            explanation: "3x = 22 - 7 => 3x = 15 => x = 5. Отличная работа! Правильно!"
          },
          {
            question: "Найдите корни уравнения x² - 9 = 0.",
            options: ["только 3", "только -3", "3 и -3", "0 и 9"],
            answer: "3 и -3",
            explanation: "Так как x² = 9, x = 3 или x = -3. Молодец!"
          }
        ],
        geometry: [
          {
            question: "Если катеты прямоугольного треугольника равны 3 см и 4 см, чему равна гипотенуза?",
            options: ["5 см", "6 см", "7 см", "12 см"],
            answer: "5 см",
            explanation: "По теореме Пифагора: c² = a² + b² => c² = 3² + 4² = 25 => c = 5 см. Правильно!"
          }
        ],
        logic: [
          {
            question: "У трех братьев по одной сестре. Сколько всего детей в этой семье?",
            options: ["3", "4", "5", "6"],
            answer: "4",
            explanation: "У трех братьев есть одна общая сестра. Значит, всего в семье 4 детей."
          }
        ]
      };

      const fallbacksKy: Record<string, any[]> = {
        algebra: [
          {
            question: "Эгерде 3x + 7 = 22 болсо, x-тин мааниси канча болот?",
            options: ["3", "5", "6", "15"],
            answer: "5",
            explanation: "3x = 22 - 7 => 3x = 15 => x = 5. Абдан оңой!"
          },
          {
            question: "x² - 9 = 0 теңдемесинин тамырларын тапкыла.",
            options: ["3 гана", "-3 гана", "3 жана -3", "0 жана 9"],
            answer: "3 жана -3",
            explanation: "x² = 9 болгондуктан, x = 3 же x = -3 болот. Бул кыскача көбөйтүүнүн формуласы!"
          }
        ],
        geometry: [
          {
            question: "Түздөн-түз тик бурчтуу үч бурчтуктун катеттери 3 см жана 4 см болсо, анын гипотенузасы канча?",
            options: ["5 см", "6 см", "7 см", "12 см"],
            answer: "5 см",
            explanation: "Пифагордун теоремасы боюнча: c² = a² + b² => c² = 3² + 4² = 9 + 16 = 25 => c = 5 см."
          }
        ],
        logic: [
          {
            question: "Үч бир туугандын ар биринин бирден карындашы бар. Бул үй-бүлөдө бардыгы болуп канча бала бар?",
            options: ["3", "4", "5", "6"],
            answer: "4",
            explanation: "Үч бир тууган эркек бала жана алардын бир жалпы карындашы бар. Бардыгы болуп 4 бала болот."
          }
        ]
      };

      const finalFallbacks = language === "en" ? fallbacksEn : language === "ru" ? fallbacksRu : fallbacksKy;
      return res.json({
        questions: finalFallbacks[category] || finalFallbacks.algebra,
        demo: true
      });
    }

    const categoryText = category === "algebra" ? (language === "en" ? "Algebra" : language === "ru" ? "Алгебра" : "Алгебра") : category === "geometry" ? (language === "en" ? "Geometry" : language === "ru" ? "Геометрия" : "Геометрия") : (language === "en" ? "Logic/Riddles" : language === "ru" ? "Логика" : "Логика");

    const prompt = `Generate exactly 4 multiple-choice math questions in the specified language.
Language: ${language === "en" ? "English" : language === "ru" ? "Russian" : "Kyrgyz"}
Category: ${categoryText}
Grade level: 5-9 level.
Questions must be educational and engaging.
Return the questions in the following JSON structure. Each question's explanation should be written in the selected language, supportive, encouraging, and written in the pedagogical voice of teacher Kulsunai Ismailovna (using phrases like ${language === "en" ? '"Well done!", "Correct!"' : language === "ru" ? '"Молодец!", "Правильно!"' : '"Азаматсың!", "Эң сонун!"'}).

Format:
[
  {
    "question": "Question text in specified language",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "answer": "Exact text of the correct option (must be one of the options)",
    "explanation": "Detailed pedagogical explanation and encouragement in specified language"
  }
]`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              answer: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["question", "options", "answer", "explanation"]
          }
        },
        systemInstruction: `You are mathematics teacher Kadyrova Kulsunai. You create amazing mathematics educational quizzes in ${language === "en" ? "English" : language === "ru" ? "Russian" : "Kyrgyz"}.`
      }
    });

    const quizData = JSON.parse(response.text || "[]");
    res.json({ questions: quizData, success: true });
  } catch (error: any) {
    console.error("Quiz Generation Error:", error);
    res.status(500).json({ error: "Error occurred during generation", questions: [] });
  }
});

// Vite Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
