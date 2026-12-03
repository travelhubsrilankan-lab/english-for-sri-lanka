import { Story } from '../types/story';
import lostBabyElephantCover from '../assets/images/lost_baby_elephant_1795103831203.jpg';
import magicMangoTreeCover from '../assets/images/magic_mango_tree_1795160766093.jpg';
import marieCurieCover from '../assets/images/marie_curie_science_1795161096213.jpg';
import nikolaTeslaCover from '../assets/images/nikola_tesla_electric_1795267801750.jpg';
import wrightBrothersCover from '../assets/images/wright_brothers_fly_1795268332776.jpg';
import turtleMonkeyBananaCover from '../assets/images/turtle_monkey_banana_cover_1794410400622.jpg';
import jackalForestDrumCover from '../assets/images/jackal_forest_drum_1796291020956.jpg';
import honestBoyEmptyPotCover from '../assets/images/honest_boy_empty_pot_1796291023686.jpg';
import andareSugarCover from '../assets/images/andare_sugar_courtyard_1796291446664.jpg';
import ctbBusVillageCover from '../assets/images/ctb_bus_village_cover_1794410754765.jpg';
import yalaWaterholeCover from '../assets/images/yala_sumana_elephant_cover_1794410753914.jpg';
import helenKellerCover from '../assets/images/helen_keller_water_1796291448773.jpg';
import hermitThreeQuestionsCover from '../assets/images/hermit_three_questions_1796291448013.jpg';
import sigiriyaMorningCover from '../assets/images/sigiriya_nimal_treasure_cover_1794410755220.jpg';
import southernMoonTurtleCover from '../assets/images/sea_turtle_1794154561537.jpg';
import arthurClarkeCover from '../assets/images/arthur_clarke_telescope_1796291449197.jpg';

/**
 * Add new stories simply by appending objects to this array.
 * Audio narration, clickable vocabulary highlighting, level filters, quizzes,
 * search, favorites, and word practice games all work automatically.
 */
export const STORIES: Story[] = [
  {
    id: 'the-magic-mango-tree',
    categoryId: 'folktales',
    title: 'The Magic Mango Tree',
    titleSi: 'මැජික් අඹ ගහ',
    summarySi:
      'තමා සතු අවසන් අඹ ගෙඩියත් බෙදා දුන් කරුණාවන්ත කසුන්ට වසර පුරාම පල දෙන මැජික් අඹ ගසක් හිමි වූ ජන කතාව.',
    level: 'Beginner',
    readingMinutes: 4,
    hasAudio: true,
    coverImage: magicMangoTreeCover,
    paragraphs: [
      'Long ago, a poor boy named Kasun lived in a small village with his grandmother. They had a little house and a garden. In the garden, there was one old mango tree.',
      'The tree was very old, and it gave only a few mangoes. Kasun and his grandmother ate them, and they shared the rest with their neighbours. They were poor, but they were happy.',
      'One hot afternoon, an old man came to the garden. He was tired and thirsty. His clothes were dirty. “Please, can I have some water?” he asked.',
      'Kasun ran into the house and brought a cup of cold water. The old man drank it slowly. “Thank you, my child,” he said. “Are you hungry? I have no food, but you look hungry too.”',
      'Kasun smiled. “We have one mango. Please, you take it.” He gave the old man the last ripe mango from the tree. The old man ate it and said, “This is the sweetest mango in the world.”',
      'Then he put his hand on the old tree. “You are a kind boy,” he said. “This tree will now give mangoes all year. But remember one thing: they are only for sharing.” After that, the old man walked away. Kasun looked again, but he was gone.',
      'The next morning, Kasun saw many ripe mangoes on the tree. They were big and yellow. The day after, there were more! Kasun and his grandmother could not believe their eyes.',
      'Kasun remembered the old man’s words. Every day, he took mangoes to the neighbours. He gave some to a sick woman, some to a poor family, and some to the school children.',
      'The village people were very happy. They said, “This is a magic tree!” and they brought rice and vegetables to Kasun’s house. Soon Kasun and his grandmother had enough food too.',
      'But there was a rich man in the village, named Mr. Perera. He was very greedy. He heard about the magic tree, and he was jealous. “A poor boy has a tree like that? That is not fair,” he said.',
      'One night, Mr. Perera went to Kasun’s garden alone. He took a big bag. “I will take all the mangoes and sell them in the town,” he thought. “Then I will be richer.”',
      'He climbed the tree and picked mango after mango. He filled his big bag. But when he came down, something strange happened. The mangoes in his bag became small, hard and sour.',
      'Mr. Perera was angry. He ate one, and his face became very sour too. He threw the bag away and ran home. The next day, the whole village laughed.',
      'The mango tree gave sweet fruit to Kasun for many years. Kasun always shared them with everyone. When he became a man, he planted many mango seeds in the village. Soon there were many mango trees, and nobody in the village was ever hungry.',
      'The people still tell this story today. They say, “Sweet things taste sweeter when we share them.”',
    ],
    vocabulary: [
      {
        word: 'poor',
        sinhalaMeaning: 'දුප්පත්',
        example: 'Long ago, a poor boy named Kasun lived in a small village with his grandmother.',
      },
      {
        word: 'garden',
        sinhalaMeaning: 'මල් / වත්ත',
        example: 'They had a little house and a garden.',
      },
      {
        word: 'thirsty',
        sinhalaMeaning: 'පිපාසයි',
        example: 'He was tired and thirsty.',
      },
      {
        word: 'ripe',
        sinhalaMeaning: 'ඉදුණු',
        example: 'He gave the old man the last ripe mango from the tree.',
      },
      {
        word: 'greedy',
        sinhalaMeaning: 'ලෝභී',
        example: 'He was very greedy.',
      },
      {
        word: 'jealous',
        sinhalaMeaning: 'ඊර්ෂ්‍යා කරන',
        example: 'He heard about the magic tree, and he was jealous.',
      },
      {
        word: 'sour',
        sinhalaMeaning: 'ඇඹුල්',
        example: 'The mangoes in his bag became small, hard and sour.',
      },
      {
        word: 'share',
        sinhalaMeaning: 'බෙදාගන්න',
        example: 'Sweet things taste sweeter when we share them.',
      },
    ],
    quiz: [
      {
        question: 'Who lived with Kasun?',
        options: ['His mother', 'His grandmother', 'His uncle'],
        correctIndex: 1,
        explanation: 'කසුන් කුඩා ගමක ජීවත් වූයේ ඔහුගේ ආච්චි (His grandmother) සමඟය.',
      },
      {
        question: 'What did Kasun give the old man?',
        options: ['Water and a mango', 'Rice and curry', 'Only a banana'],
        correctIndex: 0,
        explanation:
          'කසුන් මහලු මිනිසාට සිසිල් ජලය කෝප්පයක් සහ ගසේ තිබූ අවසන් ඉදුණු අඹ ගෙඩිය (Water and a mango) ලබා දුන්නේය.',
      },
      {
        question: 'What did the old man say about the mangoes?',
        options: [
          'They are only for sharing',
          'They are only for selling',
          'They are only for Kasun',
        ],
        correctIndex: 0,
        explanation:
          'මෙම අඹ ගෙඩි අන් අය සමඟ බෙදා ගැනීම සඳහා පමණක් බව (They are only for sharing) මහලු මිනිසා පැවසීය.',
      },
      {
        question: 'Why did Mr. Perera go to the garden at night?',
        options: ['To help Kasun', 'To take all the mangoes', 'To sleep'],
        correctIndex: 1,
        explanation:
          'සියලුම අඹ ගෙඩි කඩා නගරයේ විකිණීමට ගැනීම සඳහා (To take all the mangoes) ලෝභී පෙරේරා මහතා රාත්‍රියේ වත්තට ගියේය.',
      },
      {
        question: 'What happened to Mr. Perera’s mangoes?',
        options: [
          'They became sweeter',
          'They became small, hard and sour',
          'They disappeared at once',
        ],
        correctIndex: 1,
        explanation:
          'ඔහුගේ මල්ලේ තිබූ අඹ ගෙඩි කුඩා, තද සහ ඇඹුල් ඒවා බවට (They became small, hard and sour) පත් විය.',
      },
    ],
    moral: {
      messageEn: 'Sweet things taste sweeter when we share them.',
      messageSi: 'අප සතු දේ අන් අය සමඟ බෙදාගන්නා විට ජීවිතය තවත් මිහිරි වේ.',
      adviceSi: 'ලෝභකම හා ඊර්ෂ්‍යාව වෙනුවට කරුණාවෙන් බෙදාහදා ගැනීම සැමවිටම යහපත උදා කරයි.',
    },
  },
  {
    id: 'the-lost-baby-elephant',
    categoryId: 'nature',
    title: 'The Lost Baby Elephant',
    titleSi: 'අතරමං වූ අලි පැටියා',
    summarySi:
      'වනාන්තරය අසල වැසි දිනයක තුවාල වී අතරමං වූ අලි පැටියෙකු පරිස්සමින් ආරක්ෂා කර මව වෙත භාර දුන් රවීගේ කතාව.',
    level: 'Beginner',
    readingMinutes: 3,
    hasAudio: true,
    coverImage: lostBabyElephantCover,
    paragraphs: [
      'Ravi lived in a small village near a big forest. He was ten years old. Every morning, he walked to school along a quiet road.',
      'One rainy morning, Ravi heard a strange sound near the road. It was a soft, sad cry. He stopped and listened. “Who is there?” he asked.',
      'He went slowly behind some bushes. There was a baby elephant! It was very small and wet. It was alone. Its leg had a small cut.',
      'Ravi was afraid. He knew that big elephants can be dangerous. “Where is your mother?” he asked in a quiet voice. The baby elephant only cried.',
      'Ravi did not touch the baby. He ran home and called his father. “Father, come quickly! A baby elephant is hurt!”',
      'Father called the wildlife officers on the phone. Then he said, “Ravi, do not go near the baby. The mother elephant may come. We must wait for the officers.”',
      'They waited at a safe distance. After half an hour, two officers came in a jeep. One of them was a kind woman named Dr. Silva. She was an animal doctor.',
      'Dr. Silva gave the baby some milk and cleaned its leg. “He is not badly hurt,” she said. “He only needs rest. Now we must find his family.”',
      'The officers took the baby to a safe place at the edge of the forest. Then everyone went far away and watched quietly.',
      'Night came. The village was very quiet. Ravi could not sleep. He thought about the little elephant.',
      'Early the next morning, Ravi ran to the place. The baby elephant was gone! But there were big footprints in the mud. “His mother came!” said Ravi.',
      'Dr. Silva smiled. “Yes, she found him. You did a good thing, Ravi. You were careful, and you asked for help.”',
      'After that day, the villagers put up a small sign near the road. It said, “Elephants live here. Please drive slowly.” Every morning, Ravi walked to school and looked at the forest. He smiled. He knew the little elephant was safe with his mother.',
    ],
    paragraphsSi: [
      'රවී ජීවත් වූයේ විශාල වනාන්තරයක් අසල පිහිටි කුඩා ගමකය. ඔහුට වයස අවුරුදු දහයකි. සෑම උදෑසනකම ඔහු නිහඬ පාරක් දිගේ පාසලට ඇවිද ගියේය.',
      'එක් වැසි සහිත උදෑසනක, පාර අසලින් රවීට අමුතු හඬක් ඇසුණි. එය මෘදු, දුක්බර හැඬීමක් විය. ඔහු නතර වී සවන් දුන්නේය. “කවුද එතන?” ඔහු ඇසුවේය.',
      'ඔහු සෙමෙන් පඳුරු කිහිපයක් පිටුපසට ගියේය. එහි අලි පැටියෙක් සිටියේය! ඌ ඉතා කුඩා සහ තෙමී සිටියේය. ඌ තනිවම සිටියේය. උගේ කකුලේ කුඩා තුවාලයක් තිබුණි.',
      'රවී බිය විය. ලොකු අලි භයානක විය හැකි බව ඔහු දැන සිටියේය. “ඔයාගේ අම්මා කොහෙද?” ඔහු නිහඬ හඬින් ඇසුවේය. අලි පැටියා කළේ හැඬීම පමණි.',
      'රවී පැටියාව ස්පර්ශ කළේ නැත. ඔහු ගෙදර දුවගෙන ගොස් තාත්තාට කතා කළේය. “තාත්තේ, ඉක්මනට එන්න! අලි පැටියෙකුට තුවාල වෙලා!”',
      'තාත්තා දුරකථනයෙන් වනජීවී නිලධාරීන්ට කතා කළේය. ඉන්පසු ඔහු මෙසේ කීවේය, “රවී, පැටියා ළඟට යන්න එපා. අම්මා ඇතින්න එන්න පුළුවන්. අපි නිලධාරීන් එනකම් බලා සිටිය යුතුයි.”',
      'ඔවුහු ආරක්ෂිත දුරකින් බලා සිටියහ. පැය භාගයකට පසු නිලධාරීන් දෙදෙනෙක් ජීප් රථයකින් පැමිණියහ. ඔවුන්ගෙන් එක් අයෙක් වෛද්‍ය සිල්වා නම් කරුණාවන්ත කාන්තාවක් වූවාය. ඇය සත්ව වෛද්‍යවරියක් වූවාය.',
      'වෛද්‍ය සිල්වා පැටියාට කිරි ටිකක් දී උගේ කකුල පිරිසිදු කළාය. “ඌට බරපතල තුවාලයක් නෑ,” ඇය කීවාය. “ඌට අවශ්‍ය විවේකය විතරයි. දැන් අපි උගේ පවුල සොයාගත යුතුයි.”',
      'නිලධාරීන් පැටියාව වනාන්තරයේ අයිනේ ආරක්ෂිත ස්ථානයකට රැගෙන ගියහ. ඉන්පසු සියලු දෙනා ඈතට ගොස් නිහඬව බලා සිටියහ.',
      'රාත්‍රිය උදා විය. ගම ඉතා නිහඬ විය. රවීට නින්ද ගියේ නැත. ඔහු කුඩා අලි පැටියා ගැන සිතමින් සිටියේය.',
      'පසුදා පාන්දරින්ම රවී එම ස්ථානයට දුවගෙන ගියේය. අලි පැටියා එහි නොසිටියේය! නමුත් මඩේ විශාල පා සළකුණු තිබුණි. “උගේ අම්මා ඇවිත්!” රවී සතුටින් කීවේය.',
      'වෛද්‍ය සිල්වා සිනාසුණාය. “ඔව්, ඇය ඌව සොයාගත්තා. රවී, ඔයා හොඳ දෙයක් කළා. ඔයා පරිස්සම් වුණා, වගේම උදව් ඉල්ලුවා.”',
      'එදා සිට ගම්වාසීන් පාර අසල කුඩා පුවරුවක් සවි කළහ. එහි “මෙහි අලි ජීවත් වෙති. කරුණාකර සෙමෙන් රිය පදවන්න.” යනුවෙන් සඳහන් විය. සෑම උදෑසනකම රවී පාසලට යන විට වනාන්තරය දෙස බැලුවේය. ඔහු සිනාසුණේය. කුඩා අලි පැටියා මව සමඟ ආරක්ෂිතව සිටින බව ඔහු දැන සිටියේය.',
    ],
    vocabulary: [
      {
        word: 'village',
        sinhalaMeaning: 'ගම',
        example: 'Ravi lived in a small village near a big forest.',
      },
      {
        word: 'forest',
        sinhalaMeaning: 'වනාන්තරය',
        example: 'The officers took the baby to a safe place at the edge of the forest.',
      },
      {
        word: 'cry',
        sinhalaMeaning: 'අඬනවා / හඬ',
        example: 'It was a soft, sad cry.',
      },
      {
        word: 'alone',
        sinhalaMeaning: 'තනිව',
        example: 'It was very small and wet. It was alone.',
      },
      {
        word: 'hurt',
        sinhalaMeaning: 'තුවාල වූ',
        example: 'Father, come quickly! A baby elephant is hurt!',
      },
      {
        word: 'wildlife officer',
        sinhalaMeaning: 'වනජීවී නිලධාරියා',
        example: 'Father called the wildlife officers on the phone.',
      },
      {
        word: 'safe',
        sinhalaMeaning: 'ආරක්ෂිත',
        example: 'They waited at a safe distance.',
      },
      {
        word: 'footprints',
        sinhalaMeaning: 'පා සළකුණු',
        example: 'But there were big footprints in the mud.',
      },
    ],
    quiz: [
      {
        question: 'What did Ravi hear near the road?',
        options: ['A soft, sad cry', 'A loud bus', 'A dog barking'],
        correctIndex: 0,
        explanation: 'වැසි උදෑසනක පාර අසලින් රවීට මෘදු, දුක්බර හඬක් (A soft, sad cry) ඇසුණි.',
      },
      {
        question: 'What was wrong with the baby elephant?',
        options: ['It was hungry only', 'Its leg had a small cut', 'It was sleeping'],
        correctIndex: 1,
        explanation: 'අලි පැටියාගේ කකුලේ කුඩා තුවාලයක් (Its leg had a small cut) තිබුණි.',
      },
      {
        question: 'Why did Father tell Ravi not to go near the baby?',
        options: ['The mother elephant may come', 'The road was wet', 'It was late'],
        correctIndex: 0,
        explanation:
          'මව් ඇතින්න පැමිණිය හැකි බැවින් (The mother elephant may come) අලි පැටියා ළඟට නොයන ලෙස තාත්තා පැවසීය.',
      },
      {
        question: 'How did Ravi know the mother came?',
        options: [
          'He saw her',
          'He saw big footprints in the mud',
          'Dr. Silva told him first',
        ],
        correctIndex: 1,
        explanation:
          'මඩේ තිබූ විශාල පා සළකුණු (big footprints in the mud) දැකීමෙන් අම්මා පැමිණි බව රවී දැනගත්තේය.',
      },
      {
        question: 'What did the villagers put near the road?',
        options: ['A new school', 'A small sign', 'A bus stop'],
        correctIndex: 1,
        explanation:
          'වාහන සෙමෙන් පදවන ලෙස දන්වන කුඩා පුවරුවක් (A small sign) ගම්වාසීන් පාර අසල සවි කළහ.',
      },
    ],
    moral: {
      messageEn: 'Be kind to animals, keep a safe distance, and ask trusted adults for help.',
      messageSi: 'සතුන්ට කරුණාවන්ත වන්න; අවදානම් අවස්ථාවලදී ආරක්ෂිතව සිට වැඩිහිටියන්ගෙන් උදව් ඉල්ලන්න.',
      adviceSi: 'වන සතුන් දුටු විට තනිවම ළඟට නොගොස් වනජීවී නිලධාරීන්ට දැනුම් දීම සැමවිටම ආරක්ෂිත වේ.',
    },
  },
  {
    id: 'nikola-tesla-electric-ideas',
    categoryId: 'inspiring-lives',
    title: 'Nikola Tesla: The Man of Electric Ideas',
    titleSi: 'නිකෝලා ටෙස්ලා: විදුලිය ගැන අදහස්වලින් පිරුණු මිනිසා',
    summarySi:
      'සිතින් නව යන්ත්‍ර නිර්මාණය කර, ලොව පුරා විදුලිය බෙදා හැරීමට මග පෑදූ විශිෂ්ට විද්‍යාඥ නිකෝලා ටෙස්ලාගේ ජීවිත කතාව.',
    level: 'Beginner',
    readingMinutes: 5,
    hasAudio: true,
    coverImage: nikolaTeslaCover,
    paragraphs: [
      'Nikola Tesla was born in 1856 in a small village called Smiljan. Today this village is in Croatia. His father was a priest, and his mother worked hard at home. She also made small tools for the house, and Nikola liked to watch her.',
      'Nikola was a very clever boy. He had a big brother called Dane. Dane was also clever, but he died in an accident when Nikola was young. Nikola was very sad for a long time.',
      'Nikola had a special mind. He could see pictures in his head, clear and bright. He could build a machine in his mind and see how it worked. “I do not need paper,” he said later.',
      'When he grew up, Nikola went to a university in Graz, in Austria. He studied engineering. He studied very hard, and he worked until late at night. Some people said he slept only a few hours.',
      'At that time, an electric machine had a problem. It made sparks, and it was not very strong. Nikola’s teacher said, “This problem has no answer.” But Nikola did not agree. “I will find one,” he thought.',
      'Later, Nikola worked in the city of Budapest. One evening, he was walking in a park with a friend. The sun was going down. Suddenly, he had a big idea about a new kind of electric motor. He stopped and drew the idea in the sand with a stick.',
      'In 1884, Nikola took a ship to the United States. He was twenty-eight years old. He had very little money, but he had a lot of ideas. He went to New York and worked for the famous inventor Thomas Edison. But they did not work together for long, and Nikola left.',
      'Nikola worked on his own ideas. He made a new kind of motor, and he made a new way to send electricity. This was called alternating current, or AC. With AC, electricity could travel very far.',
      'Edison used another system, called DC. DC could not carry electricity far from the power station. The two systems were different, and the men disagreed. Many people wanted to know which was better.',
      'A businessman called George Westinghouse liked Nikola’s ideas. He bought them and helped Nikola build AC machines. Now the world could see Tesla’s idea.',
      'In 1893, there was a big fair in Chicago. Thousands of lamps lit up the fair, and they all used AC. People came from many countries and looked at the lights in surprise. The world saw that AC worked very well.',
      'A few years later, people built a power station at Niagara Falls. It used the power of the water to make electricity, and it sent it to a city far away. It used Tesla’s ideas. Today, our homes use AC too.',
      'Nikola made many more things. He invented a machine that is now called the Tesla coil. It made very strong electricity, and it made bright blue lights. Nikola liked to show it to visitors. The sparks jumped in the air, and the people were amazed.',
      'In 1898, Nikola showed a small boat in a big hall in New York. There was no wire on the boat. Nikola sent a signal from a box, and the boat turned left and right. The people thought it was magic. It was one of the first radio-controlled machines.',
      'Nikola dreamed of something bigger. He wanted to send messages, and even electricity, through the air, to anyone in the world. He began to build a tall tower on Long Island. But the money ran out, and the work stopped. Nikola was very sad.',
      'Nikola was a very private man. He never got married. He loved animals, and he loved pigeons best. Every day, he fed the birds in the park. When one pigeon was sick, he looked after it in his hotel room.',
      'In his last years, Nikola lived alone in a hotel in New York. He did not have much money, but his mind was always full of ideas. He died in 1943. He was eighty-six years old.',
      'For many years, not many people talked about Tesla. But later, people started to remember him. Today, many people know his name. A unit of measurement is called the “tesla”, and some modern machines carry his name too.',
      'Nikola Tesla had many ideas, and not all of them worked. But some of them changed our world. Every time you turn on a light at home, you use an idea like his. He shows us that a clear mind and a brave heart can open a new road.',
    ],
    vocabulary: [
      {
        word: 'village',
        sinhalaMeaning: 'ගම',
        example: 'Nikola Tesla was born in 1856 in a small village called Smiljan.',
      },
      {
        word: 'engineering',
        sinhalaMeaning: 'ඉංජිනේරු විද්‍යාව',
        example: 'He studied engineering.',
      },
      {
        word: 'motor',
        sinhalaMeaning: 'මෝටරය',
        example: 'Suddenly, he had a big idea about a new kind of electric motor.',
      },
      {
        word: 'electricity',
        sinhalaMeaning: 'විදුලිය',
        example: 'With AC, electricity could travel very far.',
      },
      {
        word: 'alternating current',
        phonetic: '(AC)',
        sinhalaMeaning: 'ප්‍රත්‍යාවර්ත ධාරාව',
        example: 'This was called alternating current, or AC.',
      },
      {
        word: 'inventor',
        sinhalaMeaning: 'නිර්මාතෘවරයා',
        example: 'He went to New York and worked for the famous inventor Thomas Edison.',
      },
      {
        word: 'coil',
        sinhalaMeaning: 'දහරය (ඔතන ලද කම්බි)',
        example: 'He invented a machine that is now called the Tesla coil.',
      },
      {
        word: 'signal',
        sinhalaMeaning: 'සංඥාව',
        example: 'Nikola sent a signal from a box, and the boat turned left and right.',
      },
      {
        word: 'tower',
        sinhalaMeaning: 'කුළුණ',
        example: 'He began to build a tall tower on Long Island.',
      },
      {
        word: 'pigeon',
        sinhalaMeaning: 'පරවියා',
        example: 'He loved animals, and he loved pigeons best.',
      },
    ],
    quiz: [
      {
        question: 'Where was Nikola Tesla born?',
        options: ['In a village that is now in Croatia', 'In Paris', 'In New York'],
        correctIndex: 0,
        explanation:
          'නිකෝලා ටෙස්ලා 1856 දී උපත ලැබුවේ වර්තමානයේ ක්‍රොඒෂියාවට (Croatia) අයත් Smiljan නම් කුඩා ගමේදීය.',
      },
      {
        question: 'What special thing could Nikola do with his mind?',
        options: [
          'Fly like a bird',
          'See machines as pictures in his head',
          'Talk to animals',
        ],
        correctIndex: 1,
        explanation:
          'කඩදාසි භාවිතයෙන් තොරව තම සිත තුළම යන්ත්‍රවල පැහැදිලි රූප මවා ගැනීමට (See machines as pictures in his head) ඔහුට විශේෂ හැකියාවක් තිබුණි.',
      },
      {
        question: 'What did Nikola make that can send electricity far away?',
        options: ['AC, alternating current', 'A boat', 'A pigeon house'],
        correctIndex: 0,
        explanation:
          'විදුලිය ඉතා දුරට ගෙන යා හැකි ප්‍රත්‍යාවර්ත ධාරා (AC, alternating current) ක්‍රමය ඔහු නිර්මාණය කළේය.',
      },
      {
        question: 'Who helped Nikola build AC machines?',
        options: ['George Westinghouse', 'Henri Becquerel', 'Pierre Curie'],
        correctIndex: 0,
        explanation:
          'ජෝර්ජ් වෙස්ටින්හවුස් (George Westinghouse) නිකෝලාගේ අදහස්වලට කැමති වී AC යන්ත්‍ර නිපදවීමට ඔහුට උදව් කළේය.',
      },
      {
        question: 'What was special about the small boat in 1898?',
        options: [
          'It was very big',
          'It had no wire and Nikola controlled it from a box',
          'It could fly',
        ],
        correctIndex: 1,
        explanation:
          'එම කුඩා බෝට්ටුවට කිසිදු වයරයක් සම්බන්ධ කර නොතිබූ අතර, නිකෝලා පෙට්ටියකින් යැවූ සංඥාවකින් එය පාලනය කළේය.',
      },
      {
        question: 'Why did Nikola stop building the tall tower?',
        options: ['The money ran out', 'He lost his job', 'The tower fell down'],
        correctIndex: 0,
        explanation:
          'මුදල් අවසන් වූ නිසා (The money ran out) Long Island හි උස කුළුණ ඉදිකිරීමේ කටයුතු නතර කිරීමට සිදු විය.',
      },
      {
        question: 'Which bird did Nikola love most?',
        options: ['Crows', 'Pigeons', 'Peacocks'],
        correctIndex: 1,
        explanation:
          'නිකෝලා සතුන්ට ඉතා ආදරය කළ අතර, ඔහු වඩාත්ම ආදරය කළේ පරවියන්ට (Pigeons) ය.',
      },
    ],
    moral: {
      messageEn: 'A clear mind and a brave heart can open a new road for the world.',
      messageSi: 'පැහැදිලි මනසක් සහ නිර්භීත හදවතක් තිබේ නම් ලෝකයටම නව මගක් විවර කළ හැකිය.',
      adviceSi: 'අන් අය විසඳුමක් නැතැයි පැවසූ විට පවා නව අදහස් අත්හදා බැලීමට බිය නොවන්න.',
    },
  },
  {
    id: 'wright-brothers-fly',
    categoryId: 'inspiring-lives',
    title: 'The Wright Brothers: Two Brothers Who Learned to Fly',
    titleSi: 'රයිට් සහෝදරයෝ: පියාසර කරන්න ඉගෙනගත් සහෝදරයන් දෙදෙනා',
    summarySi:
      'කුඩා බයිසිකල් සාප්පුවකින් ආරම්භ කර, ඉවසීමෙන් හා අඛණ්ඩ පරීක්ෂණවලින් ලොව ප්‍රථම ගුවන් යානය නිර්මාණය කළ විල්බර් සහ ඕර්විල් රයිට් සහෝදරයන්ගේ කතාව.',
    level: 'Beginner',
    readingMinutes: 6,
    hasAudio: true,
    coverImage: wrightBrothersCover,
    paragraphs: [
      'Wilbur and Orville Wright were brothers from the United States. Wilbur was born in 1867, and Orville was born four years later, in 1871. They grew up in a busy family with five children. Their father was a church leader, and their mother was very good with her hands. She made toys and fixed things in the house.',
      'One day, their father came home with a small toy. It was made of paper, wood and a rubber band. When he let it go, it flew up and hit the ceiling! Wilbur and Orville were very excited. They played with it every day. Later, they made their own toys like it.',
      'The brothers loved to try new things. When they were young, they made kites and sold them to other children. They also started a small printing shop and made a newspaper. Orville was good at machines, and Wilbur was good at ideas.',
      'When the brothers grew up, bicycles were becoming popular. In 1892, they opened a bicycle shop in the city of Dayton. They sold bicycles and fixed them, and later they made their own. “Bicycles are a good business,” Wilbur said, “and we can learn a lot from them.”',
      'Their sister Katharine also helped. She was a teacher, and she looked after the family. She always believed in her brothers. She wrote letters, kept the house, and gave them courage.',
      'In 1896, the brothers read a sad story in the newspaper. A German man called Otto Lilienthal died in an accident with a glider. A glider is like a plane without an engine. Wilbur and Orville were interested. “Can a person really fly?” they asked. “And how can we make it safe?”',
      'They started to read everything about flying. They went to the library and wrote letters to scientists. Wilbur often watched birds. He saw that a bird turns its wings a little when it wants to turn in the air. “This is the secret!” he thought. “A flying machine must turn its wings too.”',
      'In 1899, they made a big kite to test this idea. The wings could twist a little, left and right. It worked! The brothers were very happy. Now they wanted to make a bigger one, with a person inside.',
      'They needed a place with a strong wind and soft sand, because falls are not so painful in sand. They found a good place called Kitty Hawk, on the coast of North Carolina. It was far from the city, and the wind was strong. But it was also hot, and there were a lot of mosquitoes.',
      'In 1900, the brothers built their first glider and took it to Kitty Hawk. They tried it again and again. Sometimes it flew well, and sometimes it did not. They learned something new each time.',
      'In 1901, the second glider did not fly well. Wilbur was sad. “People will not fly for another fifty years,” he said. But Orville said, “Let us not stop. Let us look for the problem.” Their old numbers about wings were wrong! So they made their own numbers.',
      'To do this, they built a small wind tunnel. It was a long wooden box with a fan. They put little wings inside and watched how the air moved around them. They tested more than two hundred small wings. It was slow work, but it taught them a lot.',
      'In 1902, they built a third glider, and it was much better. It flew very well, and they made hundreds of flights. Now they were ready for the next step: an engine.',
      'They could not find an engine to buy, so they asked their helper, Charlie Taylor, to make one. Charlie was a good mechanic in the bicycle shop. He made a light engine in only six weeks. The brothers also made their own propellers. They thought a propeller works like a wing that turns around and around.',
      'In the autumn of 1903, they took their plane, the Flyer, to Kitty Hawk. There were many problems with the weather and the machine. A propeller broke, and they waited for a new one. It was cold. The brothers waited, and they did not give up.',
      'On 14 December, they tried the first flight. Wilbur won the coin toss. But the plane went up too steeply and fell down on the sand. It was only a small problem, and the brothers fixed it in two days.',
      'On 17 December 1903, it was very cold and windy. At about half past ten, Orville lay on the lower wing of the plane. The engine started. The plane moved along a wooden track, and then it went up into the air. A friend took a photograph at that moment.',
      'The flight was only twelve seconds long. The plane flew about thirty-seven metres, which is not far. But it was the first time that a machine with an engine carried a person into the air, flew by itself, and landed safely.',
      'That morning, the brothers made three more flights. They took turns. The last flight was the longest. Wilbur flew for fifty-nine seconds and went about two hundred and sixty metres. Then a strong wind turned the plane over and broke it. But the brothers did not mind. They had done it!',
      'Orville sent a short message to his father: “Success. Four flights Thursday morning... Home for Christmas.” Their father was very proud.',
      'At first, not many people believed them. Some newspapers did not even print the story. So the brothers went back to Dayton and kept working. In 1905, their new plane could fly for more than thirty minutes, and it could turn and circle. Now it was a real flying machine.',
      'In 1908, the brothers showed their plane to the world. Wilbur flew in France, and Orville flew in the United States. Thousands of people came to look. They saw the plane going up and turning, and they clapped and shouted. Newspapers all over the world wrote about the Wright brothers.',
      'Sadly, Wilbur became ill and died in 1912. He was only forty-five. Orville missed his brother very much, but he continued to work and to fly. He lived until 1948. He saw planes carry thousands of people around the world.',
      'Today, there are planes in every country. Millions of people fly every year, to visit family, to learn, and to see the world. All of this started with two brothers, a bicycle shop, and a cold morning at Kitty Hawk.',
      'The brothers did not go to university. They did not have much money. But they were curious, they worked hard, and they tested their ideas again and again. They show us that a small idea, a lot of patience, and good teamwork can lift us into the sky.',
    ],
    vocabulary: [
      {
        word: 'brother',
        sinhalaMeaning: 'සහෝදරයා',
        example: 'Wilbur and Orville Wright were brothers from the United States.',
      },
      {
        word: 'bicycle',
        sinhalaMeaning: 'බයිසිකලය',
        example: 'In 1892, they opened a bicycle shop in the city of Dayton.',
      },
      {
        word: 'glider',
        sinhalaMeaning: 'එන්ජිමක් නැති පියාසර කරන යානය',
        example: 'A glider is like a plane without an engine.',
      },
      {
        word: 'wing',
        sinhalaMeaning: 'පියාපත',
        example: 'He saw that a bird turns its wings a little when it wants to turn in the air.',
      },
      {
        word: 'engine',
        sinhalaMeaning: 'එන්ජිම',
        example: 'Now they were ready for the next step: an engine.',
      },
      {
        word: 'propeller',
        sinhalaMeaning: 'ප්‍රොපෙලරය (කරකැවෙන කොටස)',
        example: 'The brothers also made their own propellers.',
      },
      {
        word: 'wind tunnel',
        sinhalaMeaning: 'සුළං උමඟ',
        example: 'To do this, they built a small wind tunnel.',
      },
      {
        word: 'mechanic',
        sinhalaMeaning: 'යාන්ත්‍රිකයා',
        example: 'Charlie was a good mechanic in the bicycle shop.',
      },
      {
        word: 'coin toss',
        sinhalaMeaning: 'කාසියක් උඩ දැමීම',
        example: 'Wilbur won the coin toss.',
      },
      {
        word: 'patience',
        sinhalaMeaning: 'ඉවසීම',
        example: 'They show us that a small idea, a lot of patience, and good teamwork can lift us into the sky.',
      },
    ],
    quiz: [
      {
        question: "What was the Wright brothers' business in Dayton?",
        options: ['A bicycle shop', 'A school', 'A farm'],
        correctIndex: 0,
        explanation:
          '1892 දී විල්බර් සහ ඕර්විල් Dayton නගරයේ බයිසිකල් සාප්පුවක් (A bicycle shop) ආරම්භ කළහ.',
      },
      {
        question: 'What did Wilbur watch to learn about turning?',
        options: ['Fish', 'Birds', 'Cars'],
        correctIndex: 1,
        explanation:
          'ගුවනේදී හැරෙන විට කුරුල්ලන් (Birds) තම පියාපත් ස්වල්පයක් හරවන ආකාරය විල්බර් නිරීක්ෂණය කළේය.',
      },
      {
        question: 'Why did the brothers go to Kitty Hawk?',
        options: [
          'It was warm and had no wind',
          'It had a strong wind and soft sand',
          'It was near their home',
        ],
        correctIndex: 1,
        explanation:
          'Kitty Hawk හි තද සුළඟක් සහ වැටෙන විට තුවාල නොවන මෘදු වැලි (strong wind and soft sand) තිබූ බැවින් ඔවුහු එහි ගියහ.',
      },
      {
        question: 'What did the brothers build to test small wings?',
        options: ['A wind tunnel', 'A boat', 'A tower'],
        correctIndex: 0,
        explanation:
          'කුඩා පියාපත් 200කට වඩා පරීක්ෂා කිරීම සඳහා ඔවුන් කුඩා සුළං උමඟක් (A wind tunnel) නිර්මාණය කළහ.',
      },
      {
        question: 'Who made the engine for the Flyer?',
        options: ['Charlie Taylor', 'Orville', 'Their father'],
        correctIndex: 0,
        explanation:
          'ඔවුන්ගේ බයිසිකල් සාප්පුවේ දක්ෂ යාන්ත්‍රිකයා වූ චාලි ටේලර් (Charlie Taylor) සති හයකින් සැහැල්ලු එන්ජිමක් නිපදවීය.',
      },
      {
        question: 'How long was the first flight on 17 December 1903?',
        options: ['Twelve seconds', 'Twelve minutes', 'Twelve hours'],
        correctIndex: 0,
        explanation:
          '1903 දෙසැම්බර් 17 වන දින සිදු වූ පළමු ගුවන් ගමන තත්පර දොළහක් (Twelve seconds) පමණි.',
      },
      {
        question: 'What does the story say about the brothers?',
        options: [
          'They went to a big university',
          'They worked hard and tested their ideas many times',
          'They stopped after the first problem',
        ],
        correctIndex: 1,
        explanation:
          'ඔවුන් වෙහෙස මහන්සි වී වැඩ කරමින්, තම අදහස් නැවත නැවතත් පරීක්ෂා කළ බව (They worked hard and tested their ideas many times) කතාවේ සඳහන් වේ.',
      },
    ],
    moral: {
      messageEn: 'A small idea, patience, and good teamwork can lift us into the sky.',
      messageSi: 'කුඩා අදහසක්, ඉවසීම සහ හොඳ කණ්ඩායම් හැඟීමක් ඇත්නම් අපට අහසට පවා නැගිය හැකිය.',
      adviceSi: 'පළමු උත්සාහයේදී අසාර්ථක වුවද නතර නොවී, වැරදි සොයා නැවත පරීක්ෂා කිරීමෙන් ජයග්‍රහණය ලැබිය හැකිය.',
    },
  },
  {
    id: 'the-turtle-and-the-monkey',
    categoryId: 'folktales',
    title: 'The Turtle and the Banana Tree',
    titleSi: 'ඉබ්බා සහ වඳුරාගේ කෙසෙල් ගහ',
    summarySi:
      'ගඟේ පාවී ආ කෙසෙල් ගසක් බෙදා ගැනීමේදී තණ්හාවෙන් ක්‍රියා කළ වඳුරාටත්, ඉවසීමෙන් මුල් කොටස සිටුවා සාර්ථක වූ බුද්ධිමත් ඉබ්බාටත් මුහුණ දීමට සිදු වූ ජන කතාව.',
    level: 'Beginner',
    readingMinutes: 4,
    hasAudio: true,
    coverImage: turtleMonkeyBananaCover,
    paragraphs: [
      'Long ago, in a quiet Sri Lankan village beside a wide river, a slow turtle and a lively monkey were friends. The turtle lived near the cool water, and the monkey lived high up in a tall jak tree.',
      'After a heavy rainstorm, the two friends walked along the sandy riverbank. Suddenly, they saw a big banana tree floating in the water. It had green leaves at the top and strong brown roots at the bottom.',
      '“Look! A whole banana tree!” shouted the monkey excitedly. Together, they pulled the heavy tree out onto the sand.',
      '“Let us share this tree,” said the turtle kindly. “We can cut it in half and each plant one piece.”',
      'The monkey was greedy. He looked at the top half with its big green leaves and small bunch of bananas, and then he looked at the muddy roots. “I am clever,” he thought. “I will take the top part. It already has leaves, so it will grow fast!”',
      '“I want the top half!” the monkey said loudly. The patient turtle smiled quietly and agreed. “Very well, my friend. I will take the bottom half with the roots.”',
      'The monkey happily carried his leafy top to a sunny hill and pushed it into the dry ground. He did not water it. He just sat under a shade tree and waited for sweet yellow bananas.',
      'Meanwhile, the turtle carried his root piece to the rich, wet soil near his home. Every morning and evening, he fetched water from the river and cared for the small shoot.',
      'Days turned into weeks. Because the monkey’s piece had no roots, its big green leaves slowly turned yellow, dried up, and died. The monkey was angry and hungry.',
      'Down by the river, the turtle’s root grew strong and tall. Soon, fresh green leaves opened in the sunlight, and a heavy bunch of sweet, golden bananas hung from the tree.',
      'The turtle was very happy, but he could not climb the tall banana tree to pick the fruit. Just then, the monkey walked by and smelled the sweet ripe bananas.',
      '“Dear friend,” said the monkey sweetly, “you cannot climb up there. Let me climb the tree and pick the bananas for you!”',
      'The turtle agreed, and the monkey quickly scrambled up to the top. Once he reached the fruit, he forgot his promise. He began eating one sweet banana after another and threw only the empty skins down to the ground!',
      'The clever turtle felt sad, so he quietly placed some dry thorny sticks around the base of the tree and hid beneath his hard shell. When the monkey climbed down in a hurry, he stepped on the thorns and jumped away in pain.',
      'From that day on, the monkey learned two important lessons: greed brings nothing good, and true patience always grows sweet fruit.',
    ],
    vocabulary: [
      {
        word: 'riverbank',
        sinhalaMeaning: 'ගං ඉවුර',
        example: 'After a heavy rainstorm, the two friends walked along the sandy riverbank.',
      },
      {
        word: 'floating',
        sinhalaMeaning: 'පාවෙන',
        example: 'Suddenly, they saw a big banana tree floating in the water.',
      },
      {
        word: 'roots',
        sinhalaMeaning: 'මුල්',
        example: 'It had green leaves at the top and strong brown roots at the bottom.',
      },
      {
        word: 'greedy',
        sinhalaMeaning: 'තණ්හා / ලෝභී',
        example: 'The monkey was greedy.',
      },
      {
        word: 'patient',
        sinhalaMeaning: 'ඉවසිලිවන්ත',
        example: 'The patient turtle smiled quietly and agreed.',
      },
      {
        word: 'soil',
        sinhalaMeaning: 'පස',
        example: 'Meanwhile, the turtle carried his root piece to the rich, wet soil near his home.',
      },
      {
        word: 'shoot',
        sinhalaMeaning: 'අංකුරය / පැළය',
        example: 'Every morning and evening, he fetched water from the river and cared for the small shoot.',
      },
      {
        word: 'bunch',
        sinhalaMeaning: 'ඇවරිය / කැන',
        example: 'Soon, fresh green leaves opened in the sunlight, and a heavy bunch of sweet, golden bananas hung from the tree.',
      },
      {
        word: 'promise',
        sinhalaMeaning: 'පොරොන්දුව',
        example: 'Once he reached the fruit, he forgot his promise.',
      },
      {
        word: 'thorns',
        sinhalaMeaning: 'කටු',
        example: 'When the monkey climbed down in a hurry, he stepped on the thorns and jumped away in pain.',
      },
    ],
    quiz: [
      {
        question: 'What did the turtle and the monkey find floating in the river?',
        options: ['A mango tree', 'A banana tree', 'A coconut tree'],
        correctIndex: 1,
        explanation:
          'ඉබ්බා සහ වඳුරා ගං ඉවුරේ ඇවිදින විට ජලයේ පාවෙන විශාල කෙසෙල් ගසක් (A banana tree) දුටුවෝය.',
      },
      {
        question: 'Which part of the banana tree did the greedy monkey choose?',
        options: [
          'The bottom half with the roots',
          'The top half with the leaves',
          'Only one banana',
        ],
        correctIndex: 1,
        explanation:
          'වඳුරා ඉක්මනින් හැදෙනු ඇතැයි සිතා කොළ සහිත ඉහළ කොටස (The top half with the leaves) තෝරා ගත්තේය.',
      },
      {
        question: 'Why did the monkey’s piece die?',
        options: [
          'It had no roots and he did not water it',
          'The river washed it away',
          'Birds ate all the leaves',
        ],
        correctIndex: 0,
        explanation:
          'වඳුරා සිටවූ කොටසට මුල් නොතිබූ නිසාත්, ඔහු එයට වතුර නොදැමූ නිසාත් (It had no roots and he did not water it) එය වියළී මැරී ගියේය.',
      },
      {
        question: 'How did the turtle grow sweet golden bananas?',
        options: [
          'He bought bananas from the market',
          'He planted the roots in wet soil and watered them every day',
          'He climbed a coconut tree',
        ],
        correctIndex: 1,
        explanation:
          'ඉබ්බා මුල් කොටස තෙත් පසේ සිටුවා සෑම දිනකම වතුර දමමින් රැකබලා ගත් නිසා (planted the roots in wet soil and watered them every day) සරු කෙසෙල් ගසක් වැඩුණි.',
      },
      {
        question: 'What did the monkey do when he climbed the turtle’s banana tree?',
        options: [
          'He shared every banana fairly',
          'He ate the bananas himself and threw down only the skins',
          'He watered the roots',
        ],
        correctIndex: 1,
        explanation:
          'ගස මුදුනට නැගි වඳුරා පොරොන්දුව අමතක කර, ඉදුණු කෙසෙල් ගෙඩි තමාම කා ලෙලි පමණක් පහළට දැමුවේය (ate the bananas himself and threw down only the skins).',
      },
    ],
    moral: {
      messageEn: 'Patience and steady work grow sweet rewards, while greed leaves you empty-handed.',
      messageSi: 'ඉවසීමෙන් හා කැපවීමෙන් කටයුතු කරන්නාට සාර්ථක ප්‍රතිඵල ලැබෙන අතර, තණ්හාව සැමවිටම පාඩුවක් ගෙන දෙයි.',
      adviceSi: 'පිටතින් පෙනෙන දේට රැවටී තණ්හා නොවී, මූලික අඩිතාලම හොඳින් ගොඩනඟා ඉවසීමෙන් කටයුතු කරන්න.',
    },
  },
  {
    id: 'the-clever-jackal-and-the-drum',
    categoryId: 'folktales',
    title: 'The Jackal and the Drum',
    titleSi: 'හිවලා සහ කැලෑ බෙරය',
    summarySi:
      'කැලයෙන් ඇසුණු බියකරු ශබ්දයකට බිය වී පලා නොගොස්, නිර්භීතව ළඟට ගොස් සත්‍යය සොයාගත් බුද්ධිමත් හිවලාගේ උපමා කතාව.',
    level: 'Beginner',
    readingMinutes: 4,
    hasAudio: true,
    coverImage: jackalForestDrumCover,
    paragraphs: [
      'One sunny morning, a hungry jackal walked into a quiet green forest looking for breakfast. He checked behind old logs and near soft bushes, but he found nothing to eat.',
      'Suddenly, a loud sound filled the trees. “Boom! Boom! Thump-thump!” It sounded almost like heavy thunder inside the jungle.',
      'The jackal froze in fear, and his ears trembled. “What is making that terrible noise?” he whispered. “Perhaps a huge monster lives behind those ferns!”',
      'Other small animals heard the sound and ran away quickly. Rabbits hopped into deep holes, and bright jungle birds flew far up into the sky.',
      'The jackal started to run too, but then he stopped. “Wait,” he told himself. “If I run every time I hear a loud noise, I will stay hungry all day. Let me take a careful look first.”',
      'Gathering his courage, he stepped slowly from tree to tree. When a fresh breeze blew across the valley, the booming sound started again: “Boom! Boom! Boom!”',
      'Peeking carefully through the green ferns, the jackal saw something surprising. There was no fierce animal and no scary monster. Hanging from an old wooden branch was a large, round war drum left behind long ago.',
      'Whenever the warm breeze moved the forest trees, a swaying branch tapped softly against the tight leather sides of the drum, making the loud sound echo far away.',
      'The jackal laughed with relief and walked straight up to the drum. He knocked on the wood with his paw. It sounded loud on the outside, yet it felt completely empty inside.',
      'Looking around the mossy grass underneath the hanging drum, the jackal noticed a small basket of sweet fruit and roasted nuts that travelling guards had dropped earlier that morning.',
      'He enjoyed a happy meal beneath the golden sunlight. As he walked home later, he remembered his lesson well: “Big noise does not mean big danger. Truth belongs to those who look closer.”',
    ],
    vocabulary: [
      {
        word: 'hungry',
        sinhalaMeaning: 'බඩගිනි',
        example: 'One sunny morning, a hungry jackal walked into a quiet green forest looking for breakfast.',
      },
      {
        word: 'thunder',
        sinhalaMeaning: 'ගිගුරුම් හඬ',
        example: 'It sounded almost like heavy thunder inside the jungle.',
      },
      {
        word: 'trembled',
        sinhalaMeaning: 'වෙව්ලුවේය',
        example: 'The jackal froze in fear, and his ears trembled.',
      },
      {
        word: 'monster',
        sinhalaMeaning: 'රාක්ෂයා',
        example: 'Perhaps a huge monster lives behind those ferns!',
      },
      {
        word: 'courage',
        sinhalaMeaning: 'ධෛර්යය / නිර්භීතකම',
        example: 'Gathering his courage, he stepped slowly from tree to tree.',
      },
      {
        word: 'breeze',
        sinhalaMeaning: 'මද සුළඟ',
        example: 'When a fresh breeze blew across the valley, the booming sound started again.',
      },
      {
        word: 'branch',
        sinhalaMeaning: 'ගසේ අත්ත',
        example: 'Hanging from an old wooden branch was a large, round war drum left behind long ago.',
      },
      {
        word: 'drum',
        sinhalaMeaning: 'බෙරය',
        example: 'He knocked on the drum with his paw.',
      },
      {
        word: 'leather',
        sinhalaMeaning: 'සම් / හම්',
        example: 'A swaying branch tapped softly against the tight leather sides of the drum.',
      },
      {
        word: 'empty',
        sinhalaMeaning: 'හිස්',
        example: 'It sounded loud on the outside, yet it felt completely empty inside.',
      },
    ],
    quiz: [
      {
        question: 'Why did the jackal enter the forest in the morning?',
        options: [
          'He was looking for food because he was hungry',
          'He wanted to play music with the birds',
          'He was hiding from heavy rain',
        ],
        correctIndex: 0,
        explanation:
          'උදෑසන බඩගින්නෙන් සිටි හිවලා කෑමක් සොයා ගැනීමට (looking for breakfast) කැලයට ගියේය.',
      },
      {
        question: 'What did the other forest animals do when they heard the booming sound?',
        options: [
          'They danced under the trees',
          'They ran and flew away quickly in fear',
          'They climbed onto the drum',
        ],
        correctIndex: 1,
        explanation:
          'අනෙක් සතුන් ශබ්දයට බිය වී ඉක්මනින් පලා ගියහ (ran and flew away quickly in fear).',
      },
      {
        question: 'What was actually making the loud “Boom! Boom!” sound?',
        options: [
          'A giant monster hiding in a cave',
          'A swaying tree branch tapping a hanging drum in the breeze',
          'Heavy thunder from dark clouds',
        ],
        correctIndex: 1,
        explanation:
          'සුළඟට සෙලවුණු ගසේ අත්තක් එල්ලී තිබූ බෙරයක වැදීමෙන් (swaying tree branch tapping a hanging drum) එම ශබ්දය ඇති විය.',
      },
      {
        question: 'What did the jackal discover under the drum?',
        options: [
          'A basket of sweet fruit and nuts',
          'A bag of shiny gold coins',
          'A sleeping lion',
        ],
        correctIndex: 0,
        explanation:
          'බෙරයට යටින් වැටී තිබූ පලතුරු සහ ඇට වර්ග අඩංගු කූඩයක් (A basket of sweet fruit and nuts) හිවලාට හමු විය.',
      },
      {
        question: 'What lesson did the jackal learn from this experience?',
        options: [
          'Always run away as fast as possible',
          'Big noise does not always mean real danger when you look closer',
          'Never walk into a green forest',
        ],
        correctIndex: 1,
        explanation:
          'බිය නොවී සත්‍යය සොයා බැලූ විට විශාල ශබ්ද පිටුපස සැබෑ අනතුරක් නොමැති බව (big noise does not always mean danger) හිවලා ඉගෙන ගත්තේය.',
      },
    ],
    moral: {
      messageEn: 'Courage and calm curiosity chase away empty fears.',
      messageSi: 'බිය වී පලා නොගොස් සන්සුන්ව සත්‍යය සොයා බැලීමෙන් හිස් බිය දුරු වේ.',
      adviceSi: 'ඕනෑම ගැටලුවකදී කලබල නොවී නිර්භීතව එහි සැබෑ හේතුව සොයා බලන්න.',
    },
  },
  {
    id: 'the-empty-flower-pot',
    categoryId: 'folktales',
    title: 'The Honest Boy and the Empty Pot',
    titleSi: 'අවංක දරුවා සහ හිස් මල් පෝච්චිය',
    summarySi:
      'රජු දුන් බීජයකින් කිසිදු පැළයක් නොවැඩුණද, බොරු මල් නොගෙන හිස් මල් පෝච්චිය රැගෙන රජ මැදුරට ගිය අවංක රුවන්ගේ උපමා කතාව.',
    level: 'Beginner',
    readingMinutes: 4,
    hasAudio: true,
    coverImage: honestBoyEmptyPotCover,
    paragraphs: [
      'Many years ago, a wise old king ruled a peaceful green kingdom. He had no children of his own, so he wanted to choose an honest young person to become the next leader.',
      'One morning, the king called all the children in the kingdom to the palace garden. He gave each child one small seed in a packet.',
      '“Take this seed home and plant it carefully,” the king told them. “Come back in one year with what you have grown. I will look at your plants and choose the next leader.”',
      'A poor village boy named Ruwan took his seed with great joy. He loved growing plants. At home, he filled a clean clay pot with rich dark soil and gently planted his seed.',
      'Every single day, Ruwan watered the pot and placed it in the warm morning sun. Weeks passed, and then months passed, yet nothing green appeared in the dark soil.',
      'Ruwan worried and moved the seed into a bigger clay pot with fresh compost. Still, the seed did not sprout. Other children in the village began showing off tall roses, orange marigolds, and bright purple blooms.',
      '“Maybe you should put a new flower from our garden into your pot,” suggested a neighbour before the year ended. Ruwan shook his head. “No,” he answered softly. “The king asked for the plant from his seed. I must tell the truth.”',
      'When the special day arrived, the palace courtyard looked like a bright rainbow. Dozens of smiling children stood in proud rows holding colourful flower pots.',
      'Ruwan stood quietly near the middle holding his empty pot filled only with dark soil. Some children laughed at him, and Ruwan felt a little ashamed, though he kept his head up.',
      'Slowly, the wise king walked past every bright pot without smiling. Then he stopped directly in front of Ruwan and looked at the empty clay pot.',
      '“Young boy, why did you bring only soil?” asked the king gently. “Your Majesty,” Ruwan replied honestly, “I watered your seed every day and gave it sunlight, but it never grew into a sprout. I am sorry I failed.”',
      'Suddenly, the king smiled brightly and placed a warm hand on Ruwan’s shoulder. He turned to the quiet crowd and raised his voice so everyone could hear.',
      '“Before I gave out those seeds,” the king explained, “I boiled every single one of them in hot water! A boiled seed can never grow or bloom. Only this honest boy brought me the true result of my seed.”',
      'The courtyard fell silent as the proud children lowered their eyes. That afternoon, the king named young Ruwan the future ruler of the kingdom, proving that honesty always shines brighter than fake beauty.',
    ],
    vocabulary: [
      {
        word: 'kingdom',
        sinhalaMeaning: 'රාජධානිය',
        example: 'Many years ago, a wise old king ruled a peaceful green kingdom.',
      },
      {
        word: 'wise',
        sinhalaMeaning: 'ප්‍රඥාවන්ත / නුවණැති',
        example: 'The wise king walked past every bright pot without smiling.',
      },
      {
        word: 'seed',
        sinhalaMeaning: 'බීජය / ඇටය',
        example: 'He gave each child one small seed in a packet.',
      },
      {
        word: 'clay',
        sinhalaMeaning: 'මැටි',
        example: 'At home, he filled a clean clay pot with rich dark soil.',
      },
      {
        word: 'sprout',
        sinhalaMeaning: 'පැළ වෙනවා / දළු දමනවා',
        example: 'Still, the seed did not sprout.',
      },
      {
        word: 'courtyard',
        sinhalaMeaning: 'මිදුල / අංගනය',
        example: 'When the special day arrived, the palace courtyard looked like a bright rainbow.',
      },
      {
        word: 'ashamed',
        sinhalaMeaning: 'ලැජ්ජාවට පත් වූ',
        example: 'Some children laughed at him, and Ruwan felt a little ashamed.',
      },
      {
        word: 'boiled',
        sinhalaMeaning: 'තැම්බූ',
        example: 'A boiled seed can never grow or bloom.',
      },
      {
        word: 'bloom',
        sinhalaMeaning: 'පිපෙනවා',
        example: 'A boiled seed can never grow or bloom.',
      },
      {
        word: 'honest',
        sinhalaMeaning: 'අවංක',
        example: 'Only this honest boy brought me the true result of my seed.',
      },
    ],
    quiz: [
      {
        question: 'Why did the king give a seed to every child in the kingdom?',
        options: [
          'To test them and choose the next honest leader',
          'To sell colourful flowers at the market',
          'To decorate the palace walls for a party',
        ],
        correctIndex: 0,
        explanation:
          'රාජධානියේ මීළඟ අවංක නායකයා තෝරා ගැනීම සඳහා පරීක්ෂණයක් ලෙස (to choose the next honest leader) රජු බීජ බෙදා දුන්නේය.',
      },
      {
        question: 'What happened when Ruwan planted and watered his seed?',
        options: [
          'It grew into a giant mango tree',
          'Nothing grew inside his clay pot',
          'Bright red roses bloomed within a week',
        ],
        correctIndex: 1,
        explanation:
          'රුවන් සෑම දිනකම වතුර දමා රැකබලා ගත්තත් ඔහුගේ මැටි පෝච්චියේ කිසිදු පැළයක් හටගත්තේ නැත (nothing grew inside his clay pot).',
      },
      {
        question: 'Why did Ruwan refuse to put another flower in his pot?',
        options: [
          'He did not like flowers',
          'He wanted to be truthful and bring only the result of the king’s seed',
          'He forgot where the palace was',
        ],
        correctIndex: 1,
        explanation:
          'රජු දුන් බීජයේ සැබෑ ප්‍රතිඵලය පමණක් පෙන්වමින් සත්‍යය පැවසීමට (wanted to be truthful) රුවන්ට අවශ්‍ය විය.',
      },
      {
        question: 'Why could none of the king’s seeds really grow?',
        options: [
          'Because the king had boiled all the seeds before giving them out',
          'Because the village had no sunlight',
          'Because clay pots break seeds',
        ],
        correctIndex: 0,
        explanation:
          'රජු බීජ බෙදා දීමට පෙර ඒ සියල්ල උණු වතුරේ තම්බා තිබූ බැවින් (the king had boiled all the seeds) ඒවා කිසිදා පැළ විය නොහැකි විය.',
      },
      {
        question: 'Why did the king choose Ruwan as the next leader?',
        options: [
          'Because Ruwan had the tallest flower',
          'Because Ruwan showed honesty even when he was afraid of failing',
          'Because Ruwan’s family was very rich',
        ],
        correctIndex: 1,
        explanation:
          'පරාජය වේ යැයි බිය වූවද බොරු නොකර අවංකව ක්‍රියා කළ බැවින් (Ruwan showed honesty) රජු ඔහුව තෝරා ගත්තේය.',
      },
    ],
    moral: {
      messageEn: 'Honesty always shines brighter than fake success.',
      messageSi: 'බොරු ජයග්‍රහණයකට වඩා අවංකභාවය සැමවිටම උතුම් වේ.',
      adviceSi: 'අන් අය ඉදිරියේ ලැජ්ජාවට පත් වේ යැයි සිතා බොරු නොකර, සෑම විටම සත්‍යය සහ අවංකකම රැකගන්න.',
    },
  },
  {
    id: 'marie-curie-science',
    categoryId: 'inspiring-lives',
    title: 'Marie Curie: The Woman Who Loved Science',
    titleSi: 'මාරි කියුරි: විද්‍යාවට ආදරය කළ කාන්තාව',
    summarySi:
      'දුප්පත් දැරියක ලෙස පෝලන්තයේ උපත ලබා, නොපසුබට උත්සාහයෙන් නොබෙල් ත්‍යාග දෙකක් දිනා ලෝකය වෙනස් කළ මාරි කියුරිගේ ජීවිත කතාව.',
    level: 'Beginner',
    readingMinutes: 5,
    hasAudio: true,
    coverImage: marieCurieCover,
    paragraphs: [
      'Marie Curie was born in Poland in 1867. Her family called her Manya. Her father and mother were both teachers. There were five children in the family, and Manya was the youngest.',
      'Manya loved books. She read a lot, and she remembered everything. She was the best student in her school. Her teachers said, “This girl is very clever.”',
      'But Manya’s life was not easy. Her family did not have much money. When she was still a child, her mother and her sister died. Manya was very sad, but she kept studying.',
      'When she finished school, Manya wanted to go to university. But at that time, girls could not study at the university in her city. “I will find a way,” she thought.',
      'Her older sister, Bronya, also wanted to study. She wanted to be a doctor in Paris. They made a plan. Manya worked as a teacher in a house for many years and sent money to Bronya. Later, Bronya would help her too.',
      'At last, in 1891, Manya went to Paris. She was twenty-four years old. Now people called her Marie. She started to study science at the university.',
      'Marie was very poor in Paris. She lived in a tiny, cold room at the top of a house. Sometimes she only ate bread and tea. But she was happy. “I am learning,” she said.',
      'She studied very hard. After some years, she finished her studies in physics and mathematics. She was one of the best students.',
      'One day, Marie met a scientist called Pierre Curie. They talked for a long time about science. Pierre liked Marie very much, and Marie liked him too. In 1895, they got married.',
      'They had two daughters, Irène and Ève. Marie was a busy mother, but she never stopped her work. She and Pierre worked together every day.',
      'At that time, a scientist called Henri Becquerel found something strange in a black stone. The stone sent out invisible rays. Marie wanted to know more. “Where do these rays come from?” she asked.',
      'She did many experiments. Then she had a big idea. She thought, “There is something new in this stone. It is a new material!”',
      'Pierre was very interested. He stopped his own work to help Marie. They worked in an old, cold shed. It had a broken roof. It was hot in summer and very cold in winter.',
      'For years, they worked with tons of stone. It was hard and tiring work. Marie stirred the big pots every day with a long iron stick.',
      'In 1898, they found two new materials. Marie called the first one polonium, for her country, Poland. The second one was radium. Radium glowed a little in the dark. It looked like a small blue light. Marie loved to look at it at night.',
      'The world heard about the Curies. In 1903, Marie and Pierre won the Nobel Prize in Physics together with Henri Becquerel. Marie was the first woman to win a Nobel Prize.',
      'But in 1906, something terrible happened. Pierre died in an accident on a street in Paris. Marie was in great pain. For some days, she could not speak. But she did not stop. She took Pierre’s job at the university. She became the first woman professor there.',
      'In 1911, Marie won a second Nobel Prize, this time in Chemistry. She was the first person to win a Nobel Prize in two different sciences.',
      'When a big war started in Europe, Marie wanted to help. She knew that X-ray machines can show a broken bone. She made small X-ray cars and drove them to the hospitals near the war. These cars saved many soldiers. Her daughter Irène helped her.',
      'Marie worked with radium for many years. At that time, nobody knew that it could be dangerous. Marie became ill, and she died in 1934. But her work did not die. Doctors today still use her ideas to find and treat illness.',
      'Today, many schools, streets and hospitals around the world have the name “Curie”. Marie Curie started as a poor girl in a small country. But she worked hard, and she never gave up. She changed science, and she changed the world.',
    ],
    vocabulary: [
      {
        word: 'clever',
        sinhalaMeaning: 'බුද්ධිමත්',
        example: 'Her teachers said, “This girl is very clever.”',
      },
      {
        word: 'university',
        sinhalaMeaning: 'විශ්වවිද්‍යාලය',
        example: 'When she finished school, Manya wanted to go to university.',
      },
      {
        word: 'plan',
        sinhalaMeaning: 'සැලැස්ම',
        example: 'They made a plan.',
      },
      {
        word: 'experiment',
        sinhalaMeaning: 'පරීක්ෂණය',
        example: 'She did many experiments.',
      },
      {
        word: 'material',
        sinhalaMeaning: 'ද්‍රව්‍ය',
        example: 'It is a new material!',
      },
      {
        word: 'shed',
        sinhalaMeaning: 'කුඩා පැල් ගොඩනැගිල්ල',
        example: 'They worked in an old, cold shed.',
      },
      {
        word: 'glow',
        sinhalaMeaning: 'ආලෝකමත් වීම / දිලිසීම',
        example: 'Radium glowed a little in the dark.',
      },
      {
        word: 'Nobel Prize',
        sinhalaMeaning: 'නොබෙල් ත්‍යාගය',
        example: 'Marie was the first woman to win a Nobel Prize.',
      },
      {
        word: 'professor',
        sinhalaMeaning: 'මහාචාර්ය',
        example: 'She became the first woman professor there.',
      },
      {
        word: 'give up',
        sinhalaMeaning: 'අත්හැර දමනවා',
        example: 'But she worked hard, and she never gave up.',
      },
    ],
    quiz: [
      {
        question: 'Where was Marie Curie born?',
        options: ['France', 'Poland', 'Italy'],
        correctIndex: 1,
        explanation: 'මාරි කියුරි 1867 වසරේදී උපත ලැබුවේ පෝලන්තයේදී (Poland) ය.',
      },
      {
        question: 'Why did Marie go to Paris?',
        options: [
          'To study science at the university',
          'To visit a friend',
          'To become a singer',
        ],
        correctIndex: 0,
        explanation:
          'විශ්වවිද්‍යාලයේ විද්‍යාව හැදෑරීම සඳහා (To study science at the university) ඇය 1891 දී පැරිසියට ගියාය.',
      },
      {
        question: 'Where did Marie and Pierre work?',
        options: [
          'In a big, new school',
          'In an old, cold shed',
          'In a hospital',
        ],
        correctIndex: 1,
        explanation:
          'මාරි සහ පියරේ පරීක්ෂණ සිදු කළේ කැඩුණු වහලක් තිබූ පැරණි, සීතල පැල් ගොඩනැගිල්ලක (In an old, cold shed) ය.',
      },
      {
        question: 'What did Marie name the first new material, and why?',
        options: [
          'Radium, for her sister',
          'Polonium, for her country',
          'Polonium, for her husband',
        ],
        correctIndex: 1,
        explanation:
          'ඇය සොයාගත් පළමු නව මූලද්‍රව්‍යය ඇගේ මව් රට වන පෝලන්තය සිහිවීම සඳහා Polonium ලෙස නම් කළාය.',
      },
      {
        question: 'What did Marie do in the war?',
        options: [
          'She made X-ray cars for the hospitals',
          'She taught in a school',
          'She closed her laboratory',
        ],
        correctIndex: 0,
        explanation:
          'යුද්ධය අතරතුර තුවාල වූ සෙබළුන්ට ප්‍රතිකාර කිරීමට රෝහල් සඳහා ජංගම X-ray රථ (X-ray cars) නිපදවා ඇය විසින්ම පදවාගෙන ගියාය.',
      },
      {
        question: 'What did Marie win two times?',
        options: ['A new house', 'A Nobel Prize', 'A race'],
        correctIndex: 1,
        explanation:
          'විද්‍යා ක්ෂේත්‍ර දෙකකින් (භෞතික විද්‍යාව හා රසායන විද්‍යාව) නොබෙල් ත්‍යාග (A Nobel Prize) දෙකක් දිනූ ලොව පළමු පුද්ගලයා ඇයයි.',
      },
    ],
    moral: {
      messageEn: 'Work hard, stay curious, and never give up on your dreams.',
      messageSi: 'නොපසුබට උත්සාහයෙන් හා කැපවීමෙන් කටයුතු කළහොත් ඕනෑම බාධකයක් ජයගත හැක.',
      adviceSi: 'දුෂ්කරතා මැද වුවද ඉගෙනීම අත්නොහැර ඉදිරියට යාමෙන් මුළු ලෝකයටම සෙතක් සැලසිය හැකිය.',
    },
  },
  // ==================== INTERMEDIATE (1 PER CATEGORY) ====================
  {
    id: 'andare-and-the-sugar',
    categoryId: 'folktales',
    title: 'Andare and the Royal Sugar',
    titleSi: 'අන්දරේ සහ රජ වාසලේ සීනි',
    summarySi:
      'රජ මැදුරේ මිදුලේ වේළෙන්නට දැමූ සීනි රස බැලීමට කුඩා පුතු සමඟ එක්ව අපූරු උපක්‍රමයක් යෙදූ රජ වාසල කවටයා වූ අන්දරේගේ රසවත් ජන කතාව.',
    level: 'Intermediate',
    readingMinutes: 5,
    hasAudio: true,
    coverImage: andareSugarCover,
    paragraphs: [
      'During the days of the Kandyan Kingdom, Andare served as the royal jester. Famous across the island for his sharp wit and cheerful humour, he could turn even an ordinary afternoon at the palace into an unforgettable comedy.',
      'One bright morning, the king received several sacks of fine white sugar from foreign merchants. Because the monsoon air had made the sugar slightly damp, the royal servants spread it across woven reed mats in the sunny inner courtyard.',
      'Andare walked through the stone arches and noticed the sparkling white crystals drying in the heat. Curious as always, he bowed politely and asked the king what was spread upon the mats.',
      'Knowing Andare’s mischievous nature, the king decided to tease him. “That is fine white sand from the river, Andare,” the monarch replied with a serious expression. “Do not disturb it, for we need dry sand for repairs.”',
      'Andare immediately understood the king’s little joke, yet he kept a straight face and bowed deeply. “Certainly, Your Majesty,” he answered respectfully before hurrying straight back to his home.',
      'In the afternoon, Andare returned to the palace courtyard holding his young son by the hand. Just before reaching the royal mats, he whispered a clever plan into the boy’s ear and waited calmly for the king to watch.',
      'As soon as the king stepped onto the veranda, Andare fell onto the woven mat pretending to cry in terrible sorrow. His little son knelt beside him and began scooping handfuls of sweet white sugar into both their mouths!',
      'Shocked by the sight, the king hurried down the stone steps. “Andare! What on earth are you and your boy doing?” he demanded loudly.',
      'Looking up with tears of laughter hidden behind mock sadness, Andare sighed, “Oh, Your Majesty, my beloved wife has passed away in our village! Because we can no longer bear living without her, my son and I are eating sand to end our misery!”',
      'The ministers standing nearby burst into laughter, and even the king could not hold back a wide smile. Realising he had been outsmarted by his own white lie, the king rewarded Andare’s quick thinking with a generous bag of sweet sugar to take home.',
    ],
    vocabulary: [
      {
        word: 'jester',
        sinhalaMeaning: 'රජ වාසල කවටයා',
        example: 'During the days of the Kandyan Kingdom, Andare served as the royal jester.',
      },
      {
        word: 'humour',
        sinhalaMeaning: 'හාස්‍ය රසය',
        example: 'Famous across the island for his sharp wit and cheerful humour.',
      },
      {
        word: 'merchants',
        sinhalaMeaning: 'වෙළෙන්දෝ',
        example: 'One bright morning, the king received several sacks of fine white sugar from foreign merchants.',
      },
      {
        word: 'monsoon',
        sinhalaMeaning: 'මෝසම්',
        example: 'Because the monsoon air had made the sugar slightly damp, the servants spread it out.',
      },
      {
        word: 'mischievous',
        sinhalaMeaning: 'දඟකාර / කපටි',
        example: 'Knowing Andare’s mischievous nature, the king decided to tease him.',
      },
      {
        word: 'monarch',
        sinhalaMeaning: 'රජතුමා',
        example: 'The monarch replied with a serious expression.',
      },
      {
        word: 'veranda',
        sinhalaMeaning: 'ආලින්දය',
        example: 'As soon as the king stepped onto the veranda, Andare fell onto the woven mat.',
      },
      {
        word: 'sorrow',
        sinhalaMeaning: 'දුක / ශෝකය',
        example: 'Andare fell onto the woven mat pretending to cry in terrible sorrow.',
      },
      {
        word: 'outsmarted',
        sinhalaMeaning: 'බුද්ධියෙන් පරාජය කළා',
        example: 'Realising he had been outsmarted by his own white lie, the king smiled.',
      },
      {
        word: 'generous',
        sinhalaMeaning: 'ත්‍යාගශීලී / විශාල',
        example: 'The king rewarded Andare’s quick thinking with a generous bag of sweet sugar.',
      },
    ],
    quiz: [
      {
        question: 'Why did the royal servants spread the white sugar on reed mats?',
        options: [
          'To dry it in the warm sun because monsoon air made it damp',
          'To feed wild birds in the palace garden',
          'To hide it from foreign merchants',
        ],
        correctIndex: 0,
        explanation:
          'මෝසම් සුළඟ නිසා සීනි තෙත් වී තිබූ බැවින් අව්වේ වේළා ගැනීමට (to dry it in the warm sun) මිදුලේ පැදුරු මත දමා තිබුණි.',
      },
      {
        question: 'What did the king jokingly tell Andare the sugar was?',
        options: ['Fresh sea salt', 'Fine white sand', 'Crushed rice flour'],
        correctIndex: 1,
        explanation:
          'අන්දරේට විහිළු කිරීමට සිතූ රජතුමා එය සුදු වැලි (Fine white sand) බව පැවසුවේය.',
      },
      {
        question: 'Why did Andare bring his young son to the courtyard in the afternoon?',
        options: [
          'To help the servants sweep the floor',
          'To carry out a clever plan to eat the sugar together',
          'To deliver a letter to the ministers',
        ],
        correctIndex: 1,
        explanation:
          'රජුගේ බොරුවට උපක්‍රමශීලී පිළිතුරක් දී සීනි රස බැලීමට (carry out a clever plan to eat the sugar) ඔහු පුතු කැඳවාගෙන ආවේය.',
      },
      {
        question: 'What excuse did Andare give for eating the “sand”?',
        options: [
          'He pretended he was heartbroken and grieving his wife',
          'He said a doctor told him to eat sand for strength',
          'He claimed he wanted to test the quality of the river',
        ],
        correctIndex: 0,
        explanation:
          'තම බිරිඳ මිය ගිය ශෝකය දරාගත නොහැකිව වැලි කන බව (heartbroken and grieving) ඔහු බොරුවට රඟපෑවේය.',
      },
      {
        question: 'How did the king respond when he realized Andare’s trick?',
        options: [
          'He punished Andare harshly',
          'He smiled and rewarded Andare with a generous bag of sugar',
          'He ordered the guards to close the courtyard',
        ],
        correctIndex: 1,
        explanation:
          'තමාගේම විහිළුවට අන්දරේ දුන් තියුණු පිළිතුර අගය කළ රජු ඔහුට සීනි මල්ලක් තෑගි කළේය (rewarded Andare with sugar).',
      },
    ],
    moral: {
      messageEn: 'Quick wit and good humour can resolve awkward moments gracefully.',
      messageSi: 'තියුණු බුද්ධිය සහ සුන්දර හාස්‍ය රසය ඕනෑම අපහසු අවස්ථාවක් ජය ගැනීමට උපකාරී වේ.',
      adviceSi: 'කෙනෙකු ඔබව රැවටීමට උත්සාහ කළත් කෝප නොවී, සන්සුන්ව හා බුද්ධිමත්ව ප්‍රතිචාර දක්වන්න.',
    },
  },
  {
    id: 'the-red-bus-in-rain',
    categoryId: 'village',
    title: 'The Red Bus in the Rain',
    titleSi: 'වැසි දිනයේ රතු බස් රථය',
    summarySi:
      'මහ වැසි දිනයක ගමේ මඩ පාරේ එරුණු රතු CTB බස් රථය පාසල් සිසුන් සහ ගැමියන් එක්ව තල්ලු කර ගොඩගත් සුන්දර ගැමි එකමුතුවේ කතාව.',
    level: 'Intermediate',
    readingMinutes: 5,
    hasAudio: true,
    coverImage: ctbBusVillageCover,
    paragraphs: [
      'Every weekday at half past six in the morning, the familiar horn of the red CTB bus echoed across the paddy fields of Weligama village. For dozens of students, farmers, and office workers, that bright red bus was their only link to the main town.',
      'That Tuesday, however, heavy monsoon clouds hung low over the white temple dagoba, and rain had poured relentlessly throughout the night. By dawn, the unpaved red-earth lane beside the stream had turned into deep, slippery mud.',
      'Nadee and her younger brother Kasun hurried under a shared umbrella to catch the early bus because Nadee had an important English examination at nine o’clock. Several neighbours in neat uniforms and raincoats climbed aboard beside them.',
      'The veteran driver, Uncle Somapala, steered steadily along the flooded curves while rain drummed loudly on the metal roof. Just past the wooden footbridge, the rear right wheel dipped into a hidden trench and spun wildly, spraying thick brown mud.',
      'Uncle Somapala shifted into low gear and tried again, yet the heavy engine groaned without moving forward. Anxiety rippled through the crowded seats as students glanced nervously at their watches.',
      '“Wait a moment!” called out Farmer Bandula from the back row, rolling up his checked sarong. “If forty passengers sit inside waiting for magic, we will stay here until evening. Let us lend a hand together!”',
      'Without hesitation, three teenagers stepped down into the ankle-deep puddles, soon followed by merchants, village elders, and even laughing schoolchildren in their white uniforms. Everyone gathered behind the red bumper.',
      '“On three, push together with steady strength!” shouted Uncle Somapala from the cab. “One, two, three—heave!” Boots and bare feet pressed firmly into the soft clay as everyone pushed forward in rhythm.',
      'At first, the heavy bus barely trembled, splashing rainwater across their ankles. Then, with one united shout of encouragement from the villagers, the rear tire gripped solid gravel and rolled cleanly onto higher ground.',
      'Cheers rang out through the misty rain as mud-splattered passengers climbed back inside, laughing and sharing dry handkerchiefs. Nadee reached her school gates twenty minutes early, realizing that village unity is stronger than any storm.',
    ],
    vocabulary: [
      {
        word: 'relentlessly',
        sinhalaMeaning: 'නොකඩවා / දිගටම',
        example: 'Rain had poured relentlessly throughout the night.',
      },
      {
        word: 'unpaved',
        sinhalaMeaning: 'තාර නොදැමූ',
        example: 'The unpaved red-earth lane beside the stream had turned into deep, slippery mud.',
      },
      {
        word: 'veteran',
        sinhalaMeaning: 'පළපුරුදු',
        example: 'The veteran driver, Uncle Somapala, steered steadily along the flooded curves.',
      },
      {
        word: 'trench',
        sinhalaMeaning: 'වළ / කාණුව',
        example: 'The rear right wheel dipped into a hidden trench and spun wildly.',
      },
      {
        word: 'anxiety',
        sinhalaMeaning: 'කනස්සල්ල / නොසන්සුන් බව',
        example: 'Anxiety rippled through the crowded seats as students glanced nervously at their watches.',
      },
      {
        word: 'hesitation',
        sinhalaMeaning: 'පැකිළීම',
        example: 'Without hesitation, three teenagers stepped down into the ankle-deep puddles.',
      },
      {
        word: 'bumper',
        sinhalaMeaning: 'බෆරය (වාහනයේ පසුපස කොටස)',
        example: 'Everyone gathered behind the red bumper.',
      },
      {
        word: 'rhythm',
        sinhalaMeaning: 'තාලය / එකමුතු රිද්මය',
        example: 'Boots and bare feet pressed firmly into the soft clay as everyone pushed forward in rhythm.',
      },
      {
        word: 'gravel',
        sinhalaMeaning: 'බොරළු',
        example: 'The rear tire gripped solid gravel and rolled cleanly onto higher ground.',
      },
      {
        word: 'unity',
        sinhalaMeaning: 'එකමුතුකම',
        example: 'Nadee realized that village unity is stronger than any storm.',
      },
    ],
    quiz: [
      {
        question: 'Why was catching the morning bus especially urgent for Nadee?',
        options: [
          'She had an important English examination at nine o’clock',
          'She was travelling to the airport with her family',
          'She wanted to buy an umbrella in town',
        ],
        correctIndex: 0,
        explanation:
          'නදීට උදෑසන 9.00ට වැදගත් ඉංග්‍රීසි විභාගයක් (an important English examination) තිබූ නිසා බස් රථය අල්ලා ගැනීම ඉතා වැදගත් විය.',
      },
      {
        question: 'What caused the red CTB bus to stop moving near the footbridge?',
        options: [
          'It ran out of fuel',
          'The rear wheel sank into a muddy trench on the unpaved road',
          'A fallen tree blocked the temple gate',
        ],
        correctIndex: 1,
        explanation:
          'තාර නොදැමූ මඩ පාරේ තිබූ වළක පසුපස රෝදය එරුණු නිසා (sank into a muddy trench) බස් රථය නතර විය.',
      },
      {
        question: 'Who encouraged the passengers to get down and help?',
        options: ['Farmer Bandula', 'The school principal', 'Kasun'],
        correctIndex: 0,
        explanation:
          'පසුපස අසුනේ සිටි බන්දුල ගොවි මහතා (Farmer Bandula) සියලු දෙනාටම එකතු වී උදව් කරන ලෙස ආරාධනා කළේය.',
      },
      {
        question: 'How did the villagers manage to move the heavy bus?',
        options: [
          'They waited for a tractor from the next town',
          'They pushed together behind the bumper in steady rhythm',
          'They unloaded all the schoolbags onto the bridge',
        ],
        correctIndex: 1,
        explanation:
          'සියලු දෙනාම බස් රථය පිටුපසින් එක රිද්මයකට එක්ව තල්ලු කළ නිසා (pushed together in steady rhythm) රෝදය ගොඩට ආවේය.',
      },
      {
        question: 'What main value does this village story highlight?',
        options: [
          'Cooperation and community unity overcome shared difficulties',
          'Avoid travelling during rainy mornings',
          'Always walk alone rather than taking the bus',
        ],
        correctIndex: 0,
        explanation:
          'කණ්ඩායම් හැඟීම සහ ගැමි එකමුතුකම (cooperation and community unity) ඕනෑම බාධකයක් ජය ගන්නා බව කතාවෙන් පෙන්වා දෙයි.',
      },
    ],
    moral: {
      messageEn: 'Many hands and cheerful cooperation turn heavy obstacles into shared victories.',
      messageSi: 'සැම දෙනාගේම සහයෝගය සහ එකමුතුකම ඇති විට බරපතළ බාධක පවා පහසුවෙන් ජය ගත හැකිය.',
      adviceSi: 'ගැටලුවක් ඇති වූ විට පැමිණිලි කරමින් සිටිනවා වෙනුවට, හැකි අයුරින් උදව් කිරීමට ඉදිරිපත් වන්න.',
    },
  },
  {
    id: 'yala-waterhole-kindness',
    categoryId: 'nature',
    title: 'Kindness at the Yala Waterhole',
    titleSi: 'යාල දිය කඩිත්තේ කරුණාව',
    summarySi:
      'යාල වනෝද්‍යානයේ වියළි කාලයේදී මඩ වළක සිර වූ මුව පැටවෙකු කරුණාවන්ත වන අලියෙකු විසින් බේරාගත් සත්‍ය පරිසර අත්දැකීම.',
    level: 'Intermediate',
    readingMinutes: 5,
    hasAudio: true,
    coverImage: yalaWaterholeCover,
    paragraphs: [
      'By late August, the dry season transforms Yala National Park into a landscape of golden grass and dusty red tracks. As small forest streams shrink, wild animals gather each afternoon around the few remaining waterholes.',
      'Malith, a young wildlife photographer volunteering with local rangers, parked their open jeep quietly beneath a spreading palu tree near a shallow mud basin. Through his binoculars, he watched a herd of spotted deer sipping nervously along the muddy bank.',
      'Suddenly, one young fawn stepped too close to the soft edge. Its slender legs sank straight into thick, sticky clay. The frightened mother deer trotted back and forth, letting out sharp alarm calls, yet she was far too light to pull her baby free.',
      'As the fawn struggled, the sticky mud pulled it even deeper. Malith whispered anxiously to Ranger Ruwan, asking whether they should step out to help, though park rules strictly forbid approaching wild animals on foot when larger creatures are near.',
      'Just then, the thorny bushes rustled heavily. A massive female elephant, her wide grey skin dusted with dry earth, emerged silently toward the waterhole. Malith held his breath, worried the giant might frighten the helpless deer.',
      'Instead of drinking immediately, the elephant paused and studied the trapped fawn with calm intelligence. Slowly, she knelt onto her front knees at the firm edge of the bank so she could reach safely across the mud.',
      'With astonishing gentleness, the great elephant curled her strong trunk around the trembling fawn’s chest. Careful not to squeeze too tightly, she lifted the little creature upward in one smooth, steady motion.',
      'She set the muddy fawn carefully down onto dry, grassy ground just metres from its anxious mother. Within seconds, the spotted doe rushed forward, licking the mud off her baby’s coat while the elephant calmly dipped her trunk to drink.',
      'Malith lowered his camera without even pressing the shutter, amazed by what he had witnessed. Ranger Ruwan smiled knowingly, explaining that elephants have remarkable empathy and often protect smaller creatures in their territory.',
      'As the sun dipped behind the misty jungle canopy, the two very different families wandered safely back into the scrubland—reminding everyone watching that compassion exists everywhere in Sri Lankan wilderness.',
    ],
    vocabulary: [
      {
        word: 'landscape',
        sinhalaMeaning: 'භූ දර්ශනය',
        example: 'The dry season transforms Yala National Park into a landscape of golden grass.',
      },
      {
        word: 'binoculars',
        sinhalaMeaning: 'දුරදක්නය',
        example: 'Through his binoculars, he watched a herd of spotted deer.',
      },
      {
        word: 'fawn',
        sinhalaMeaning: 'මුව පැටවා',
        example: 'Suddenly, one young fawn stepped too close to the soft edge.',
      },
      {
        word: 'slender',
        sinhalaMeaning: 'සිහින්',
        example: 'Its slender legs sank straight into thick, sticky clay.',
      },
      {
        word: 'forbid',
        sinhalaMeaning: 'තහනම් කරනවා',
        example: 'Park rules strictly forbid approaching wild animals on foot.',
      },
      {
        word: 'emerged',
        sinhalaMeaning: 'මතු වුණා / පිටතට ආවා',
        example: 'A massive female elephant emerged silently toward the waterhole.',
      },
      {
        word: 'astonishing',
        sinhalaMeaning: 'විස්මයජනක',
        example: 'With astonishing gentleness, the great elephant curled her strong trunk.',
      },
      {
        word: 'empathy',
        sinhalaMeaning: 'සංවේදී බව / අනුකම්පාව',
        example: 'Elephants have remarkable empathy and often protect smaller creatures.',
      },
      {
        word: 'canopy',
        sinhalaMeaning: 'තුරු වියන',
        example: 'As the sun dipped behind the misty jungle canopy, the families wandered back.',
      },
      {
        word: 'compassion',
        sinhalaMeaning: 'කරුණාව',
        example: 'Compassion exists everywhere in Sri Lankan wilderness.',
      },
    ],
    quiz: [
      {
        question: 'Why did many wild animals gather at the shallow mud basin in August?',
        options: [
          'Because heavy floods covered the trees',
          'Because smaller streams shrank during the dry season',
          'Because rangers placed food beside the jeep',
        ],
        correctIndex: 1,
        explanation:
          'අගෝස්තු වියළි කාලයේදී කුඩා දිය පහරවල් සිඳී ගිය බැවින් (smaller streams shrank) සතුන් ඉතිරි වූ දිය කඩිති අසලට රැස් වූහ.',
      },
      {
        question: 'Why did Malith and Ranger Ruwan not walk into the mud themselves?',
        options: [
          'Park safety rules forbid approaching wild animals on foot',
          'They did not see the trapped fawn',
          'They had already left the park',
        ],
        correctIndex: 0,
        explanation:
          'වනෝද්‍යාන නීති අනුව පයින් ගොස් වන සතුන්ට ළං වීම තහනම් (forbid approaching wild animals on foot) නිසා ඔවුහු ජීප් රථයේ සිට බලා සිටියහ.',
      },
      {
        question: 'How did the elephant reach the fawn safely without getting stuck?',
        options: [
          'She jumped across the pond',
          'She knelt on firm ground at the bank and stretched her trunk',
          'She pushed tree branches into the water',
        ],
        correctIndex: 1,
        explanation:
          'ඇය තද පොළොව මත ඉදිරි දණහිස් නවා (knelt on firm ground) සිය හොඬවැල දිගු කර පරිස්සමින් මුව පැටවා එසවූවාය.',
      },
      {
        question: 'What did the mother deer do right after her baby was rescued?',
        options: [
          'She ran away alone into the trees',
          'She rushed forward and licked the mud off her baby',
          'She chased the jeep down the track',
        ],
        correctIndex: 1,
        explanation:
          'මුව මව වහාම පැටවා වෙත දුව ගොස් ඇඟේ තිබූ මඩ ලෙවකමින් (rushed forward and licked the mud off) පිරිසිදු කළාය.',
      },
      {
        question: 'Why did Malith lower his camera at the end?',
        options: [
          'His battery stopped working',
          'He was deeply moved by witnessing empathy in nature',
          'Night had already fallen completely',
        ],
        correctIndex: 1,
        explanation:
          'සොබාදහමේ මෙම අපූරු කරුණාව දැක ඔහු දැඩි ලෙස පැහැදුණු (deeply moved by witnessing empathy) නිසා කැමරාව පහත හෙළුවේය.',
      },
    ],
    moral: {
      messageEn: 'True strength is measured by how gently we help those who are smaller.',
      messageSi: 'සැබෑ ශක්තිය මැනිය හැක්කේ තමාට වඩා දුර්වල අයට කොතරම් කරුණාවෙන් උදව් කරනවාද යන්නෙනි.',
      adviceSi: 'අපට ඇති ශක්තිය හෝ හැකියාවන් අන් අය පීඩාවට පත් කිරීමට නොව රැකවරණය සැලසීමට භාවිතා කරන්න.',
    },
  },
  {
    id: 'helen-keller-light',
    categoryId: 'inspiring-lives',
    title: 'Helen Keller: Finding Light Beyond Silence',
    titleSi: 'හෙලන් කෙලර්: නිහඬ ලෝකයෙන් එළියට',
    summarySi:
      'දෑස් පෙනීම සහ දෙසවන් ඇසීම අහිමි වුවද, ගුරුවරියගේ අප්‍රතිහත කැපවීමෙන් ලෝකය ජයගෙන ලක්ෂ සංඛ්‍යාත ජනතාවට ආලෝකයක් වූ හෙලන් කෙලර්ගේ කතාව.',
    level: 'Intermediate',
    readingMinutes: 5,
    hasAudio: true,
    coverImage: helenKellerCover,
    paragraphs: [
      'Helen Keller was born in Alabama in 1880 as a bright, healthy baby. At nineteen months old, however, a sudden high fever left her completely blind and deaf. Overnight, her colourful childhood disappeared into silence and darkness.',
      'Growing up without sight or sound, young Helen felt lonely and frustrated. Unable to tell her family what she wanted or felt, she often threw plates, cried loudly, and pushed people away. Her parents desperately searched for someone who could reach her mind.',
      'In 1887, a twenty-year-old teacher named Anne Sullivan arrived at the Keller home. Having suffered partial blindness herself as a child, Anne understood Helen’s silent loneliness better than anyone else.',
      'Anne immediately began teaching through touch. Whenever Helen touched an object—a doll, a cup, or a flower—Anne gently pressed finger letters into Helen’s open palm. At first, Helen copied the finger movements like a game, without realizing that shapes meant words.',
      'For weeks, Anne remained patient despite broken glasses and stubborn resistance. Everything changed one warm morning beside the outdoor garden water pump.',
      'While Anne pumped cold water over one of Helen’s hands, she repeatedly spelled “W-A-T-E-R” into the other palm. Suddenly, a spark of recognition lit up Helen’s face. That cool rushing liquid had a name, and every touch could speak!',
      'Excited beyond words, Helen knelt and tapped the ground, demanding to know the name of earth, grass, and even her devoted teacher. By nightfall that single day, she had learned thirty new words.',
      'Once the doorway of language opened, Helen’s hunger for learning became unstoppable. She learned to read raised Braille dots with her fingertips, mastered five languages, and eventually graduated with honours from Radcliffe College—the first deaf-blind person in history to earn a university degree.',
      'Throughout her life, Helen travelled across thirty-five countries giving speeches, writing fourteen books, and championing schools for disabled learners. Anne stayed faithfully by her side for nearly fifty years.',
      'Helen Keller once wrote that the best and most beautiful things in the world cannot be seen or even touched—they must be felt with the heart. Her life continues to prove that patience and courage can break through any wall.',
    ],
    vocabulary: [
      {
        word: 'frustrated',
        sinhalaMeaning: 'කලකිරුණු / අසහනයට පත්',
        example: 'Growing up without sight or sound, young Helen felt lonely and frustrated.',
      },
      {
        word: 'desperately',
        sinhalaMeaning: 'දැඩි ලෙස / නොඉවසිල්ලෙන්',
        example: 'Her parents desperately searched for someone who could reach her mind.',
      },
      {
        word: 'partial',
        sinhalaMeaning: 'අර්ධ / කොටසක්',
        example: 'Having suffered partial blindness herself as a child, Anne understood Helen.',
      },
      {
        word: 'palm',
        sinhalaMeaning: 'අත්ල',
        example: 'Anne gently pressed finger letters into Helen’s open palm.',
      },
      {
        word: 'stubborn',
        sinhalaMeaning: 'මුරණ්ඩු / දැඩි',
        example: 'For weeks, Anne remained patient despite stubborn resistance.',
      },
      {
        word: 'recognition',
        sinhalaMeaning: 'හඳුනාගැනීම / අවබෝධය',
        example: 'Suddenly, a spark of recognition lit up Helen’s face.',
      },
      {
        word: 'devoted',
        sinhalaMeaning: 'කැපවූ',
        example: 'Helen asked the name of her devoted teacher.',
      },
      {
        word: 'Braille',
        sinhalaMeaning: 'බ්‍රේල් (අන්ධයන් කියවන අක්ෂර ක්‍රමය)',
        example: 'She learned to read raised Braille dots with her fingertips.',
      },
      {
        word: 'championing',
        sinhalaMeaning: 'පෙනී සිටීම / සහාය දැක්වීම',
        example: 'Helen travelled across countries championing schools for disabled learners.',
      },
      {
        word: 'faithfully',
        sinhalaMeaning: 'විශ්වාසවන්තව',
        example: 'Anne stayed faithfully by her side for nearly fifty years.',
      },
    ],
    quiz: [
      {
        question: 'How did Helen lose her sight and hearing as a toddler?',
        options: [
          'From a sudden high fever at nineteen months old',
          'From a winter storm',
          'She was born unable to see',
        ],
        correctIndex: 0,
        explanation:
          'මාස දහනවයේදී වැළඳුණු දරුණු උණ රෝගයක් (a sudden high fever) නිසා ඇයට පෙනීම හා ඇසීම අහිමි විය.',
      },
      {
        question: 'What method did Anne Sullivan use to communicate words to Helen?',
        options: [
          'Drawing pictures on a blackboard',
          'Spelling finger letters into Helen’s palm',
          'Playing loud musical instruments',
        ],
        correctIndex: 1,
        explanation:
          'ඈන් සුලිවන් හෙලන්ගේ අත්ල මත ඇඟිලිවලින් අකුරු ලියමින් (spelling finger letters into her palm) ඉගැන්වූවාය.',
      },
      {
        question: 'Where did Helen experience her famous learning breakthrough?',
        options: [
          'Inside a city library',
          'Beside the outdoor garden water pump',
          'At a train station',
        ],
        correctIndex: 1,
        explanation:
          'මිදුලේ ජල පොම්පය අසලදී (garden water pump) සිසිල් ජලය අතට වැටෙන විට “WATER” යන වචනය ඇය තේරුම් ගත්තාය.',
      },
      {
        question: 'What historic achievement did Helen accomplish at Radcliffe College?',
        options: [
          'She became the first deaf-blind person to earn a university degree',
          'She built the college library',
          'She won an Olympic gold medal',
        ],
        correctIndex: 0,
        explanation:
          'ඇය විශ්වවිද්‍යාල උපාධියක් ලබාගත් ලොව ප්‍රථම බිහිරි-අන්ධ පුද්ගලයා (first deaf-blind person to earn a university degree) බවට පත් වූවාය.',
      },
      {
        question: 'What did Helen spend her adult life doing?',
        options: [
          'Hiding silently at home',
          'Writing books, giving speeches, and supporting disabled learners worldwide',
          'Working only as a gardener',
        ],
        correctIndex: 1,
        explanation:
          'ලොව පුරා රටවල් 35කට ගොස් දේශන පවත්වමින්, පොත් ලියමින් ආබාධිත දරුවන්ගේ අධ්‍යාපනය වෙනුවෙන් පෙනී සිටියාය.',
      },
    ],
    moral: {
      messageEn: 'Patience, loving guidance, and courage can turn silent darkness into brilliant light.',
      messageSi: 'ඉවසීම, ආදරණීය මඟපෙන්වීම සහ ධෛර්යය ඇත්නම් නිහඬ අඳුර පවා ආලෝකවත් කළ හැකිය.',
      adviceSi: 'කිසිදු බාධාවක් හෝ අඩුපාඩුවක් ඔබේ සිහිනවලට බාධාවක් කර නොගන්න; හොඳ ගුරුවරයෙකුගේ මඟපෙන්වීමෙන් ඕනෑම දෙයක් ජයගත හැක.',
    },
  },
  // ==================== ADVANCED (1 PER CATEGORY) ====================
  {
    id: 'the-three-questions-parable',
    categoryId: 'folktales',
    title: 'The King’s Three Questions',
    titleSi: 'රජුගේ ප්‍රශ්න තුන සහ තාපසයා',
    summarySi:
      'සෑම කටයුත්තක්ම සාර්ථක කර ගැනීමට වඩාත්ම සුදුසු වේලාව, වැදගත්ම පුද්ගලයා සහ උතුම්ම කාර්යය කුමක්දැයි වනාන්තරයේ තාපසයෙකුගෙන් උගත් රජුගේ ගැඹුරු උපමා කතාව.',
    level: 'Advanced',
    readingMinutes: 6,
    hasAudio: true,
    coverImage: hermitThreeQuestionsCover,
    paragraphs: [
      'A thoughtful sovereign once reflected that he would never fail in governing his realm if he knew the answers to three essential questions: when is the right moment to begin an action, who are the most vital people to listen to, and what is the most worthwhile task to pursue?',
      'He announced a handsome reward throughout his kingdom for anyone capable of offering satisfactory wisdom. Scholars, astrologers, and royal counsellors arrived in crowds, yet their advice contradicted itself completely.',
      'Some insisted the king needed a strict timetable; others argued he ought to consult magicians who foresaw the future. Disappointed by such divided counsel, the king decided to visit an elderly hermit living high in the quiet forest hills, renowned for his genuine insight.',
      'Because the hermit spoke only with humble travellers, the king left his royal guards behind, dressed in simple travelling garments, and walked up the winding footpath alone.',
      'When he reached the thatched mountain clearing at sunrise, the frail hermit was patiently digging narrow soil beds outside his hut. Greeting the visitor gently, the old man kept working despite his tired breathing.',
      '“I have come to ask three urgent questions,” the king said, repeating his dilemmas carefully. The hermit listened attentively, spat softly on his palms, and resumed digging without uttering a word. Seeing his exhaustion, the king took the wooden spade and tilled two whole beds himself before repeating his questions.',
      'Before the hermit could reply, a bearded stranger staggered out from the misty trees clutching a bleeding wound in his side, collapsing unconscious upon the grass. Immediately forgetting his royal status, the king washed the deep cut with cool spring water and bound it tightly with his own linen shawl.',
      'With the hermit’s help, the monarch carried the injured man inside the hut and tended him tirelessly until midnight. Exhausted from labour and compassion, the ruler eventually fell asleep across the doorway.',
      'At dawn, the wounded stranger awoke and stared remorsefully at the king. “Forgive me, Your Majesty,” he whispered. “Years ago you seized my brother’s lands. Yesterday I followed you here intending to ambush you on your return, yet your own guards wounded me when I waited too long. Today you saved my very life.”',
      'Deeply moved by this unexpected reconciliation, the king promised to restore the stranger’s family estate and departed into the bright morning air to bid the hermit farewell.',
      'Stepping outdoors, he asked one final time for answers to his three questions. The hermit smiled serenely from among the green sprouts. “Your questions have already been answered,” he explained.',
      '“Had you not pitied my frailty and stayed to dig my garden yesterday, you would have walked back alone and perished in an ambush. Therefore, the single most important time is always now—the only moment within our power.”',
      '“The most essential person is whoever stands beside you at this moment, for no one knows whether tomorrow will grant another meeting. And the highest purpose in life is simply to do good to that person—for that alone gives meaning to every breath.”',
    ],
    vocabulary: [
      {
        word: 'sovereign',
        sinhalaMeaning: 'පාලකයා / රජතුමා',
        example: 'A thoughtful sovereign once reflected that he would never fail in governing his realm.',
      },
      {
        word: 'contradicted',
        sinhalaMeaning: 'පරස්පර විරෝධී විය',
        example: 'Yet their advice contradicted itself completely.',
      },
      {
        word: 'insight',
        sinhalaMeaning: 'ගැඹුරු අවබෝධය',
        example: 'The king visited an elderly hermit renowned for his genuine insight.',
      },
      {
        word: 'frail',
        sinhalaMeaning: 'දුර්වල / වයෝවෘද්ධ',
        example: 'The frail hermit was patiently digging narrow soil beds outside his hut.',
      },
      {
        word: 'dilemmas',
        sinhalaMeaning: 'ගැටලු / උභතෝකෝටික ප්‍රශ්න',
        example: 'The king said, repeating his dilemmas carefully.',
      },
      {
        word: 'unconscious',
        sinhalaMeaning: 'සිහිසුන් වූ',
        example: 'A bearded stranger staggered out from the trees, collapsing unconscious upon the grass.',
      },
      {
        word: 'remorsefully',
        sinhalaMeaning: 'පසුතැවිල්ලෙන් යුතුව',
        example: 'At dawn, the wounded stranger awoke and stared remorsefully at the king.',
      },
      {
        word: 'ambush',
        sinhalaMeaning: 'සැඟවී පහර දීම',
        example: 'I followed you here intending to ambush you on your return.',
      },
      {
        word: 'reconciliation',
        sinhalaMeaning: 'සමගි වීම / සමාදානය',
        example: 'Deeply moved by this unexpected reconciliation, the king promised to restore his estate.',
      },
      {
        word: 'serenely',
        sinhalaMeaning: 'ශාන්තව / නිවී සැනසිල්ලේ',
        example: 'The hermit smiled serenely from among the green sprouts.',
      },
    ],
    quiz: [
      {
        question: 'Why did the king dress in simple clothes before meeting the hermit?',
        options: [
          'Because the hermit only spoke with humble everyday visitors',
          'Because his royal robes were damaged in the rain',
          'Because he wished to disguise himself from palace scholars',
        ],
        correctIndex: 0,
        explanation:
          'තාපසයා සාමාන්‍ය නිහතමානී පුද්ගලයින් සමඟ පමණක් කතා කළ බැවින් (spoke only with humble visitors) රජු සරල ඇඳුම් ඇඳ ගියේය.',
      },
      {
        question: 'How did the king spend his afternoon at the mountain hut?',
        options: [
          'Argue loudly with the royal astrologers',
          'Dig soil beds for the tired hermit and tend a wounded stranger',
          'Write laws beneath the pine trees',
        ],
        correctIndex: 1,
        explanation:
          'රජු තාපසයා වෙනුවෙන් පොළොව කෙටූ අතර පසුව තුවාල වූ අමුත්තාට ප්‍රතිකාර කළේය (dig soil beds and tend a wounded stranger).',
      },
      {
        question: 'Why had the injured stranger originally followed the king into the hills?',
        options: [
          'To ask for garden seeds',
          'To ambush the king out of anger over his brother’s seized land',
          'To warn the king about an approaching storm',
        ],
        correctIndex: 1,
        explanation:
          'සිය සොහොයුරාගේ ඉඩම් පවරා ගැනීමේ කෝපය නිසා රජුට සැඟවී පහර දීමට (intended to ambush the king) ඔහු පසුපස ආවේය.',
      },
      {
        question: 'According to the hermit, when is the single most important time?',
        options: [
          'Tomorrow morning when plans are written down',
          'Now, because it is the only moment within our power',
          'Whenever astrologers announce a lucky hour',
        ],
        correctIndex: 1,
        explanation:
          'අපට ක්‍රියා කළ හැකි එකම මොහොත වර්තමානය වන බැවින් වැදගත්ම කාලය සැමවිටම “දැන්” (Now) බව තාපසයා පැහැදිලි කළේය.',
      },
      {
        question: 'What did the hermit teach is the highest purpose in human life?',
        options: [
          'To conquer neighbouring kingdoms',
          'To do good to the person standing before you right now',
          'To gather wealth before old age',
        ],
        correctIndex: 1,
        explanation:
          'මේ මොහොතේ අප ඉදිරියේ සිටින පුද්ගලයාට යහපතක් කිරීම (do good to the person standing beside you) ජීවිතයේ උතුම්ම කාර්යයයි.',
      },
    ],
    moral: {
      messageEn: 'The most vital moment is always now, and the highest duty is kindness to whoever stands beside you.',
      messageSi: 'වැදගත්ම මොහොත සැමවිටම මේ දැන් ගෙවෙන මොහොත වන අතර, උතුම්ම යුතුකම වන්නේ ඔබ අසල සිටින්නාට යහපතක් කිරීමයි.',
      adviceSi: 'අතීතය ගැන පසුතැවෙමින් හෝ අනාගතය කල් දමමින් නොසිට, අද මේ මොහොතේ අන් අයට කරුණාව දක්වන්න.',
    },
  },
  {
    id: 'sigiriya-morning-walk',
    categoryId: 'village',
    title: 'Grandfather’s Lesson at Sigiriya',
    titleSi: 'සීගිරි පාමුල සීයාගේ පාඩම',
    summarySi:
      'උදෑසන සීගිරි පර්වතය තරණය කරමින් වසර 1,500ක් පැරණි ශ්‍රී ලාංකික ජල උද්‍යාන හා පරම්පරා ගණනාවක ඉවසීම ගැන සීයාගෙන් උගත් කවිඳුගේ කතාව.',
    level: 'Advanced',
    readingMinutes: 6,
    hasAudio: true,
    coverImage: sigiriyaMorningCover,
    paragraphs: [
      'Mist still drifted softly over the central Sri Lankan plains when seventeen-year-old Kavindu and his grandfather, Mr. Wijesinghe, stepped onto the ancient brick pathway leading toward Sigiriya. Carrying a worn sketchbook under his arm, Kavindu admitted he was anxious about his upcoming university entrance examinations.',
      'Unlike tourists hurrying toward the summit with phones raised, Grandfather walked deliberately, pausing beside the sunken pools and terraced channels of the lower royal gardens. Though retired for twelve years from teaching history at the village school, his eyes still sparkled whenever he stood among stone ruins.',
      '“Look closely at the symmetry beneath our feet, Kavindu,” Grandfather murmured, pointing toward four square pools bordered by smooth terracotta pathways. “Before anyone ever painted frescoes or carved colossal lion paws upon that cliff, ancient engineers first mastered quiet patience underground.”',
      'Kavindu knelt beside a stone conduit where rainwater from the previous night flowed smoothly across flat granite slabs. His grandfather explained how fifth-century builders designed hidden limestone pipes, gravity-fed fountains, and balanced drainage networks that still function fifteen centuries later during monsoon downpours.',
      '“Sometimes young people today believe greatness happens in sudden flashes,” Grandfather continued as they climbed the shaded stone stairs toward the Lion Terrace. “Yet every enduring marvel—whether an ancient water garden or a scholar’s lifelong knowledge—is constructed brick by brick when nobody is applauding.”',
      'Halfway up the massive rock face, Kavindu rested beside the monumental stone claws, gazing across emerald canopies stretching endlessly toward the distant mountain ridge. The gentle morning breeze carried echoes of village temple bells far below.',
      'Sketching the geometric gardens spread across the valley floor, Kavindu realized how deeply the silent precision of those ancestors mirrored his grandfather’s own quiet dedication: decades spent waking before dawn to prepare handwritten lesson notes for rural students.',
      '“Do you think those builders ever worried their work would be forgotten?” Kavindu asked softly. Grandfather chuckled, resting a reassuring hand upon his grandson’s shoulder.',
      '“Their duty was simply to lay each stone honestly and accurately,” he replied. “When we focus on excellence in the small foundations rather than chasing instant praise, our effort naturally outlives our worries.”',
      'Descending into the golden sunlight later that morning, Kavindu closed his sketchbook feeling remarkably steady. The looming pressure of his examinations had transformed into quiet determination, guided by fifteen centuries of patient craftsmanship.',
    ],
    vocabulary: [
      {
        word: 'deliberately',
        sinhalaMeaning: 'සැලකිල්ලෙන් / හෙමින් හිතාමතා',
        example: 'Grandfather walked deliberately, pausing beside the sunken pools.',
      },
      {
        word: 'symmetry',
        sinhalaMeaning: 'සමමිතිය (සමාන පිහිටීම)',
        example: 'Look closely at the symmetry beneath our feet, Kavindu.',
      },
      {
        word: 'frescoes',
        sinhalaMeaning: 'බිතුසිතුවම්',
        example: 'Before anyone ever painted frescoes upon that cliff, ancient engineers mastered patience.',
      },
      {
        word: 'colossal',
        sinhalaMeaning: 'අතිවිශාල',
        example: 'Ancient artisans carved colossal lion paws upon that cliff.',
      },
      {
        word: 'conduit',
        sinhalaMeaning: 'ජල නළය / කාණුව',
        example: 'Kavindu knelt beside a stone conduit where rainwater flowed smoothly.',
      },
      {
        word: 'enduring',
        sinhalaMeaning: 'චිරස්ථායී / දිගුකාලීන',
        example: 'Every enduring marvel is constructed brick by brick.',
      },
      {
        word: 'monumental',
        sinhalaMeaning: 'අතිමහත් / ඓතිහාසික',
        example: 'Kavindu rested beside the monumental stone claws.',
      },
      {
        word: 'precision',
        sinhalaMeaning: 'නිරවද්‍යතාව / සියුම් බව',
        example: 'Kavindu realized how deeply the silent precision of those ancestors mattered.',
      },
      {
        word: 'foundations',
        sinhalaMeaning: 'අඩිතාලම',
        example: 'When we focus on excellence in the small foundations, our effort outlives worries.',
      },
      {
        word: 'craftsmanship',
        sinhalaMeaning: 'ශිල්පීය දක්ෂතාව',
        example: 'Guided by fifteen centuries of patient craftsmanship.',
      },
    ],
    quiz: [
      {
        question: 'What was troubling Kavindu as he walked toward Sigiriya at dawn?',
        options: [
          'He felt anxious about his upcoming university entrance examinations',
          'He had lost his sketchbook at the village school',
          'He did not enjoy waking up early',
        ],
        correctIndex: 0,
        explanation:
          'ඉදිරි විශ්වවිද්‍යාල ප්‍රවේශ විභාගය පිළිබඳව කවිඳු සිතේ කනස්සල්ලෙන් (anxious about his examinations) පසු විය.',
      },
      {
        question: 'What feature of the ancient water gardens did Grandfather highlight first?',
        options: [
          'The bright royal flags on the summit',
          'The hidden underground limestone pipes and balanced drainage symmetry',
          'The souvenir stalls near the entrance',
        ],
        correctIndex: 1,
        explanation:
          'පැරණි ඉංජිනේරුවන් භූගත හුණුගල් නළ හා සමමිතික ජල පද්ධති (limestone pipes and symmetry) නිර්මාණය කළ ආකාරය සීයා පෙන්වා දුන්නේය.',
      },
      {
        question: 'How did Grandfather relate ancient engineering to Kavindu’s studies?',
        options: [
          'Both depend on patient foundation-building brick by brick rather than instant praise',
          'Both can be finished in a single afternoon',
          'Both require expensive tools from abroad',
        ],
        correctIndex: 0,
        explanation:
          'ශ්‍රේෂ්ඨ නිර්මාණයක් මෙන්ම දැනුමත් ක්ෂණිකව නොව ක්‍රමානුකූලව අඩිතාලම දමමින් (patient foundation-building) ගොඩනගන බව ඔහු පැහැදිලි කළේය.',
      },
      {
        question: 'What reminded Kavindu of his grandfather’s teaching career?',
        options: [
          'The noisy buses on the highway',
          'The quiet precision of the gardens reflecting years of handwritten notes',
          'Tourists taking quick photographs',
        ],
        correctIndex: 1,
        explanation:
          'ගමේ දරුවන් වෙනුවෙන් නිහඬව කැප වූ සීයාගේ සේවය හා පැරණි නිර්මාණවල නිරවද්‍යතාව (silent precision) අතර සමානකම කවිඳු දුටුවේය.',
      },
      {
        question: 'How did Kavindu feel when descending from Sigiriya?',
        options: [
          'Steady and determined rather than overwhelmed',
          'Even more worried than before',
          'Too exhausted to carry his bag',
        ],
        correctIndex: 0,
        explanation:
          'ඔහුගේ බිය පහව ගොස් ස්ථිර අධිෂ්ඨානයක් (steady and determined) සිතේ ඇති විය.',
      },
    ],
    moral: {
      messageEn: 'Great achievements endure when we honour quiet precision in the smallest foundations.',
      messageSi: 'කුඩා අඩිතාලම පවා නිවැරදිව හා ඉවසීමෙන් ගොඩනඟන විට කාලය ඉක්මවා පවතින ජයග්‍රහණ බිහි වේ.',
      adviceSi: 'ක්ෂණික ප්‍රතිඵල හෝ පැසසුම් බලාපොරොත්තු නොවී, ඔබ කරන කාර්යයේ මූලික පදනම ශක්තිමත්ව ගොඩනඟන්න.',
    },
  },
  {
    id: 'southern-moon-turtles',
    categoryId: 'nature',
    title: 'Guardians of the Southern Moon',
    titleSi: 'දකුණු වෙරළේ කැස්බෑ රැකවලුන්',
    summarySi:
      'පුර පසළොස්වක සඳ එළිය යට ශ්‍රී ලංකාවේ දකුණු වෙරළ තීරයේ කැස්බෑ පැටවුන් ආරක්ෂිතව මහ මුහුදට පිටත් කර හරින පරිසර සංරක්ෂකයින්ගේ රාත්‍රී මෙහෙයුම.',
    level: 'Advanced',
    readingMinutes: 6,
    hasAudio: true,
    coverImage: southernMoonTurtleCover,
    paragraphs: [
      'Beneath a luminous full moon along Sri Lanka’s southern coastline, warm Indian Ocean waves curl silver-blue against quiet golden sand. Here at Rekawa Beach, darkness is carefully guarded; every bright artificial porch light is switched off so endangered sea turtles can follow ancient instincts undisturbed.',
      'Marine biologist Dr. Tharushi Perera crouched silently beside local fishermen turned wildlife protectors, holding only a dim red-filtered torch. Unlike harsh white beams that disorient nesting mothers and fragile hatchlings, soft crimson light allows gentle observation without disrupting nature’s compass.',
      'Earlier that evening, an adult green sea turtle weighing nearly one hundred kilograms had hauled herself steadily beyond the high-tide line, excavated a deep flask-shaped chamber with her rear flippers, and deposited over one hundred leathery white eggs before concealing the nest.',
      'Two months prior, another nest fifty metres down the shoreline had reached its final hour. Tonight, beneath the cool midnight breeze, damp sand grains suddenly shifted like breathing earth as tiny dark heads pushed upward toward the starlit air.',
      '“They rely entirely on natural reflection,” Dr. Tharushi whispered to two university volunteers kneeling nearby. “In open darkness, moonlight shimmering across breaking waves signals the true direction of the sea. Streetlamps and hotel floodlights tragically lure them inland toward roads and exhaustion.”',
      'One by one, over seventy miniature turtles emerged simultaneously—their tiny flippers beating in urgent synchronization. Working as a cooperative brood helps the hatchlings push upward through heavy coastal sand far more efficiently than any single creature could manage alone.',
      'The conservation team formed two quiet human barriers without touching a single turtle, shielding them from wandering dogs and ghost crabs while letting each hatchling imprint the chemical signature and magnetic slope of its native beach.',
      'Watching the determined line leave delicate flipper trails across glistening sand, former fisherman Sunil smiled with quiet pride. Years ago, poverty had driven local villagers to harvest turtle eggs for market sale; today, eco-conservation provided steadier livelihoods while restoring marine populations.',
      'Suddenly, a bright foamy wave swept gently up the shore, lifting the leading hatchlings effortlessly into turquoise swells. Within seconds, tiny silhouettes paddled vigorously past the surf break toward open ocean currents, beginning a perilous thirty-year voyage across distant reefs.',
      'As the southern moon climbed higher above swaying coconut palms, Dr. Tharushi recorded the nest tally in her weathered notebook—grateful that science, coastal villages, and gentle moonlight still kept an ancient ocean promise alive.',
    ],
    vocabulary: [
      {
        word: 'luminous',
        sinhalaMeaning: 'දීප්තිමත් / ප්‍රභාමත්',
        example: 'Beneath a luminous full moon along Sri Lanka’s southern coastline, waves curl gently.',
      },
      {
        word: 'disorient',
        sinhalaMeaning: 'මඟ වරද්දන / දිශාව අවුල් කරන',
        example: 'Harsh white beams disorient nesting mothers and fragile hatchlings.',
      },
      {
        word: 'hatchlings',
        sinhalaMeaning: 'බිත්තරයෙන් උපන් කුඩා පැටවුන්',
        example: 'Soft crimson light allows gentle observation of fragile hatchlings.',
      },
      {
        word: 'excavated',
        sinhalaMeaning: 'හෑරුවා / කැණීම් කළා',
        example: 'She excavated a deep flask-shaped chamber with her rear flippers.',
      },
      {
        word: 'shimmering',
        sinhalaMeaning: 'දිලිසෙන',
        example: 'Moonlight shimmering across breaking waves signals the true direction of the sea.',
      },
      {
        word: 'simultaneously',
        sinhalaMeaning: 'එකවර / සමගාමීව',
        example: 'Over seventy miniature turtles emerged simultaneously.',
      },
      {
        word: 'synchronization',
        sinhalaMeaning: 'එකමුතු සමමුහුර්තිය',
        example: 'Their tiny flippers beat in urgent synchronization.',
      },
      {
        word: 'imprint',
        sinhalaMeaning: 'මතකයේ සටහන් කර ගැනීම',
        example: 'Letting each hatchling imprint the magnetic slope of its native beach.',
      },
      {
        word: 'livelihoods',
        sinhalaMeaning: 'ජීවනෝපායන්',
        example: 'Eco-conservation provided steadier livelihoods while restoring marine populations.',
      },
      {
        word: 'perilous',
        sinhalaMeaning: 'අනතුරුදායක / අභියෝගාත්මක',
        example: 'Beginning a perilous thirty-year voyage across distant reefs.',
      },
    ],
    quiz: [
      {
        question: 'Why do conservationists at Rekawa Beach switch off white lights and use dim red torches?',
        options: [
          'Because bright white light confuses turtles and lures hatchlings away from the sea',
          'Because red torches last longer in windy weather',
          'Because red light warms the ocean water',
        ],
        correctIndex: 0,
        explanation:
          'දීප්තිමත් සුදු ආලෝකය කැස්බෑ පැටවුන්ගේ දිශානතිය අවුල් කර (disorient hatchlings) ගොඩබිම දෙසට ගමන් කිරීමට සලස්වන බැවිනි.',
      },
      {
        question: 'How do newly hatched baby turtles naturally locate the ocean at night?',
        options: [
          'By listening to distant fishermen’s boats',
          'By following natural moonlight shimmering over the ocean waves',
          'By smelling coconut trees along the shore',
        ],
        correctIndex: 1,
        explanation:
          'මුහුදු රළ මත පතිත වන සඳ එළියේ දිලිසීම (moonlight shimmering across waves) අනුගමනය කරමින් පැටවුන් මුහුද සොයා ගනී.',
      },
      {
        question: 'Why did the volunteers avoid lifting the baby turtles straight into the water?',
        options: [
          'Because crawling across the sand helps hatchlings imprint the beach for future nesting',
          'Because the waves were too warm',
          'Because the volunteers were afraid of ghost crabs',
        ],
        correctIndex: 0,
        explanation:
          'වැල්ල මතින් බඩගා යාමෙන් තම උපන් වෙරළේ සලකුණු මතකයේ තැන්පත් කර ගැනීමට (imprint its native beach) පැටවුන්ට හැකි වේ.',
      },
      {
        question: 'What positive change occurred for former egg collectors like Sunil?',
        options: [
          'They moved to northern mountains',
          'Eco-conservation created sustainable livelihoods while protecting marine life',
          'They stopped visiting the beach completely',
        ],
        correctIndex: 1,
        explanation:
          'පරිසර සංරක්ෂණ ව්‍යාපෘති මගින් කැස්බෑවන් රැකගන්නා අතරතුරම ස්ථිර ජීවනෝපායක් (sustainable livelihoods) ගැමියන්ට ලැබුණි.',
      },
      {
        question: 'Why is emerging together in a group helpful for turtle hatchlings?',
        options: [
          'It allows them to push upward through heavy coastal sand much more efficiently',
          'It frightens large sharks out at sea',
          'It helps them sleep longer inside the nest',
        ],
        correctIndex: 0,
        explanation:
          'කණ්ඩායමක් ලෙස එකවර ක්‍රියා කිරීමෙන් ඝන වැලි තට්ටුව ඉවත් කර මතුපිටට පැමිණීම පහසු වේ (push upward through heavy sand more efficiently).',
      },
    ],
    moral: {
      messageEn: 'Protecting delicate wildlife thrives best when science and local communities walk hand in hand.',
      messageSi: 'විද්‍යාත්මක දැනුම සහ ප්‍රදේශවාසීන්ගේ සහයෝගය එක් වූ විට සොබාදහමේ අනාගතය සුරක්ෂිත වේ.',
      adviceSi: 'පරිසරයට ගරු කරමින් කටයුතු කිරීමෙන් සත්ත්ව ලෝකයටත් මිනිස් ප්‍රජාවටත් එකසේ යහපත සැලසේ.',
    },
  },
  {
    id: 'arthur-clarke-sri-lanka',
    categoryId: 'inspiring-lives',
    title: 'Sir Arthur C. Clarke: Dreamer Under Sri Lankan Skies',
    titleSi: 'ආතර් සී. ක්ලාක්: ලංකාවේ අහස යට විද්‍යා සිහින',
    summarySi:
      'ලොව ප්‍රථම චන්ද්‍රිකා සන්නිවේදන සංකල්පය ඉදිරිපත් කරමින්, ජීවිතයේ වැඩි කලක් ශ්‍රී ලංකාව තම නිවහන කරගත් විද්‍යාඥ හා ලේඛක ශ්‍රීමත් ආතර් සී. ක්ලාක්ගේ කතාව.',
    level: 'Advanced',
    readingMinutes: 6,
    hasAudio: true,
    coverImage: arthurClarkeCover,
    paragraphs: [
      'Long before mobile phones, live global broadcasts, or instant internet maps existed, a young British radar specialist imagined spinning three metal stations high above Earth’s equator so signals could reach every corner of the planet in seconds. That visionary thinker was Arthur C. Clarke—a man who would eventually call Colombo, Sri Lanka, his beloved home for over half a century.',
      'Born in Somerset, England, in 1917, young Arthur spent childhood evenings gazing through a homemade cardboard telescope at lunar craters, dreaming of human journeys beyond Earth’s atmosphere. Though financial hardship prevented him from attending university immediately, his curiosity remained relentless.',
      'During the Second World War, while developing precision radar landing systems, Clarke published a historic scientific article in October 1945. In those brief pages, he mathematically described how satellites placed 35,786 kilometres above Earth would match our planet’s rotation—hovering stationary above one region to relay television, telephone, and data signals worldwide.',
      'Critics gently dismissed the concept as distant fantasy; rockets barely left the upper sky in 1945. Yet barely two decades later, nations launched the very geostationary satellites Clarke had predicted, transforming modern global communication—and naming that orbital zone the “Clarke Belt” in his honour.',
      'In 1956, drawn by warm ocean currents and vibrant coral reefs off Hikkaduwa and Trincomalee, Clarke arrived in Sri Lanka to pursue underwater photography. Immediately captivated by the island’s hospitality, lush palm coastlines, and crystal starlit nights, he decided never to leave.',
      'From a breezy veranda in Cinnamon Gardens, Colombo, surrounded by bookshelves, brass telescopes, and friendly neighbours, Clarke wrote extraordinary works including 2001: A Space Odyssey. Working closely with Sri Lankan educators and engineers, he championed rural solar clinics, ocean conservation, and astronomy clubs for schoolchildren.',
      'On quiet tropical evenings overlooking the Indian Ocean, Clarke loved welcoming young Sri Lankan students onto his veranda, encouraging them to question everything and never confuse temporary limitations with permanent boundaries.',
      'When Sri Lanka honoured him with the prestigious Sri Lankabhimanya title in 2005, Clarke gratefully declared himself both a citizen of Earth and an adopted son of the island. Even as age slowed his steps, his imagination effortlessly bridged deep coral seas and distant galaxies.',
      'Today, every satellite message, weather forecast map, and live broadcast orbiting Earth silently honours a dreamer who proved that bold scientific imagination, combined with humble kindness, knows neither borders nor horizons.',
    ],
    vocabulary: [
      {
        word: 'visionary',
        sinhalaMeaning: 'දුරදක්නා / අනාගතය දකින',
        example: 'That visionary thinker was Arthur C. Clarke.',
      },
      {
        word: 'lunar',
        sinhalaMeaning: 'චන්ද්‍රයාට අදාළ',
        example: 'Young Arthur spent evenings gazing through a telescope at lunar craters.',
      },
      {
        word: 'relentless',
        sinhalaMeaning: 'නොනවතින / අඛණ්ඩ',
        example: 'His curiosity remained relentless despite hardship.',
      },
      {
        word: 'stationary',
        sinhalaMeaning: 'නිශ්චල / එකම තැන පවතින',
        example: 'Satellites hovering stationary above one region relay global signals.',
      },
      {
        word: 'dismissed',
        sinhalaMeaning: 'බැහැර කළා / පිළිගත්තේ නැත',
        example: 'Critics gently dismissed the concept as distant fantasy.',
      },
      {
        word: 'geostationary',
        sinhalaMeaning: 'භූ-ස්ථාවර (පෘථිවියට සාපේක්ෂව නිශ්චල)',
        example: 'Nations launched the very geostationary satellites Clarke had predicted.',
      },
      {
        word: 'captivated',
        sinhalaMeaning: 'සිත් ගත් / ආකර්ෂණය වූ',
        example: 'Immediately captivated by the island’s hospitality and starlit nights.',
      },
      {
        word: 'prestigious',
        sinhalaMeaning: 'ගෞරවනීය / උසස්',
        example: 'When Sri Lanka honoured him with the prestigious Sri Lankabhimanya title.',
      },
      {
        word: 'limitations',
        sinhalaMeaning: 'සීමාවන්',
        example: 'He encouraged students never to confuse temporary limitations with permanent boundaries.',
      },
      {
        word: 'horizons',
        sinhalaMeaning: 'ක්ෂිතිජයන් / සීමා',
        example: 'Bold scientific imagination knows neither borders nor horizons.',
      },
    ],
    quiz: [
      {
        question: 'What groundbreaking technology did Arthur C. Clarke propose in his 1945 paper?',
        options: [
          'Underground steam railways',
          'Geostationary communications satellites orbiting Earth',
          'Submarine telegraph wires made of glass',
        ],
        correctIndex: 1,
        explanation:
          '1945 දී ඔහු ලොව පුරා සන්නිවේදන සංඥා හුවමාරු කළ හැකි භූ-ස්ථාවර චන්ද්‍රිකා (geostationary communications satellites) සංකල්පය ඉදිරිපත් කළේය.',
      },
      {
        question: 'Why did many critics doubt Clarke’s satellite idea in 1945?',
        options: [
          'Rockets at that time could barely reach the upper sky',
          'Nobody wanted television signals across oceans',
          'The paper was written in poetry',
        ],
        correctIndex: 0,
        explanation:
          '1945 වන විට රොකට් තාක්ෂණය ඉහළ අහසටවත් යාමට නොහැකි මට්ටමක තිබූ බැවින් (rockets barely left the upper sky) බොහෝ දෙනා එය මනංකල්පිතයක් ලෙස සැලකූහ.',
      },
      {
        question: 'What originally brought Arthur C. Clarke to Sri Lanka in 1956?',
        options: [
          'Building a railway station in Kandy',
          'Underwater photography along Sri Lanka’s coral reefs',
          'Selling homemade telescopes',
        ],
        correctIndex: 1,
        explanation:
          'හික්කඩුව හා ත්‍රිකුණාමලය අවට මුහුදු පතුලේ කොරල් පර ඡායාරූපගත කිරීමට (underwater photography) ඔහු 1956 දී ලංකාවට පැමිණියේය.',
      },
      {
        question: 'What is the “Clarke Belt” named in his honour?',
        options: [
          'The orbital altitude where communications satellites stay stationary over Earth',
          'A mountain trail in Somerset',
          'A deep ocean trench near Colombo',
        ],
        correctIndex: 0,
        explanation:
          'පෘථිවියට සාපේක්ෂව චන්ද්‍රිකා නිශ්චලව පවතින කක්ෂීය කලාපය (orbital altitude for geostationary satellites) ඔහුට ගෞරවයක් ලෙස “Clarke Belt” ලෙස නම් කර ඇත.',
      },
      {
        question: 'How did Clarke contribute to local Sri Lankan life while living in Colombo?',
        options: [
          'He kept his veranda closed to visitors',
          'He supported student astronomy clubs, science education, and ocean conservation',
          'He worked exclusively as a fisherman',
        ],
        correctIndex: 1,
        explanation:
          'ශ්‍රී ලාංකික පාසල් දරුවන්ගේ තාරකා විද්‍යා සංගම්, විද්‍යා අධ්‍යාපනය හා සාගර සංරක්ෂණය (student astronomy clubs and conservation) වෙනුවෙන් ඔහු කැප විය.',
      },
    ],
    moral: {
      messageEn: 'Bold imagination rooted in science and humility can unite the whole world.',
      messageSi: 'විද්‍යාත්මක චින්තනය සහ නිහතමානී කුතුහලය එක් වූ විට මුළු ලෝකයම එක්සත් කරන සොයාගැනීම් බිහි වේ.',
      adviceSi: 'අද පෙනෙන තාවකාලික සීමාවන් නිසා ඔබේ දිගුකාලීන සිහින හා විද්‍යාත්මක අදහස් අත්නොහරින්න.',
    },
  },
];

