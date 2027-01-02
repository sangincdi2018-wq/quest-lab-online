/* 이번 주 책 (이북 읽기) — 읽기 화면과 책 내용이 모두 이 파일에 있어요.
   학생 화면(js/space.js)의 Library는 DSBooks.ebooks(권, 레슨)을 '이번 레슨 책'으로, BOOKS를 '더 읽기'로 보여 주고 DSBooks.open(책, ctx)로 열어요.
   이번 레슨 책(April 전자책)은 ebooks/{sp2-b2-l1}/에 index.html, voice.js(녹음 음성), cover.webp가 한 벌씩 있고, 제목은 아래 EB에 있어요.
   책 추가: BOOKS에 한 권을 넣고 그림을 books/{dir}/1.. 순서로 둬요. 포인트와 레슨 완료 수에는 들어가지 않아요. */
(function () {
  const FKB = 'https://freekidsbooks.org/wp-content/uploads/';
  const OWN = { by: '글·그림: 대구상인 캠퍼스 (DS)', lic: '' };
  const CHANGED = '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요.';
  const BOOKS = [
    { id: 'gappu', dir: 'gappu', ext: 'jpg', lv: 'SD1-2', lesson: 1, title: "Gappu Can't Dance", ko: '공연 춤을 연습하는 Gappu', task: 'page',
      credit: { by: '글: Menaka Raman · 그림: Krishna Chandran', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2021/06/gappu-can-t-dance-pratham-FKB.pdf', lic: 'CC BY 4.0' },
      pages: [
        ["Gappu Can't Dance"],
        ["Komal Ma'am is showing 1A dance steps for Wednesday's class play."],
        ['Thaka dhimi thai!', '“Lift your left hand high.”'],
        ['Uh-oh!', 'Gappu lifts her right hand.', "Gappu can't dance!"],
        ['Bippity bop bop boom!', '“Run fast around the room.”'],
        ['Uh-oh!', 'Gappu is too slow.', "Gappu can't dance!"],
        ['Thaka-dina-din tak!', '“Everybody jump up.”'],
        ['Uh-oh!', 'Gappu sits down.', "Gappu can't dance!"],
        ['Dooby doop diddly din din!', '“Put your right leg in.”'],
        ['Uh-oh!', 'Gappu puts her right leg out.', "Gappu can't dance!"],
        ['Everyone giggles and points, as Gappu gets it wrong.', "But Komal Ma'am knows what to do.", 'She tells the class, “Follow Gappu!”'],
        ['Thaka dhimi thai! Some hands low, some hands high.', 'Bippity bop bop boom! Fast and slow around the room.', "Thaka-dina-din tak! It doesn't matter if you're down or up.", 'Dooby doop diddly din din! Just make sure you join in.'],
        ['Gappu CAN dance.', 'And so can you!']],
      quiz: [
        ['What are the kids getting ready for?', ['a class play', 'a test', 'a birthday party'], 0],
        ['The teacher says, “Everybody jump up.” What does Gappu do?', ['She jumps up.', 'She sits down.', 'She goes home.'], 1],
        ['What does the teacher tell the class at the end?', ['“Stop dancing!”', '“Go home!”', '“Follow Gappu!”'], 2]] },
    { id: 'grandma-dance', dir: 'grandma-dance', ext: 'svg', lv: 'SD1-2', lesson: 2, title: "Grandma Can Dance!", ko: "할머니가 무대에 올라요", task: 'page', credit: OWN,
      pages: [
        ["Mia and her friends are in a dance group.", "The show is today!"],
        ["Mia's phone rings.", "It is Sam.", "“I'm sick,” he says. “I can't dance today.”"],
        ["“Oh no!” says Mia. “The dance needs four people.”", "Now there are only three."],
        ["“Who can dance with us?” Joy asks.", "Mia's brother can't. He is too small.", "The dog can't. He only runs in circles!"],
        ["“I can dance,” says Grandma.", "The kids look at Grandma.", "“You can?” Mia asks."],
        ["Grandma turns on the music.", "She steps left. She steps right.", "She spins and claps!", "“Wow!” the kids shout."],
        ["“You step too fast, Ben,” Grandma says.", "“Listen to the beat. One, two, three, four!”", "Now everyone dances together."],
        ["At the show, Grandma dances in the front.", "She jumps up high.", "People clap and clap!"],
        ["“Where did you learn to dance?” Mia asks.", "Grandma shows her an old picture.", "Young Grandma is onstage, and she is dancing!"]],
      quiz: [
        ["Why can't Sam dance today?", ["He is too small.", "He is sick.", "He has no shoes."], 1],
        ["How many people does the dance need?", ["four", "three", "five"], 0],
        ["What is in the old picture?", ["Mia's brother", "a dog in a show", "Young Grandma dancing onstage"], 2]] },
    { id: 'music-stopped', dir: 'music-stopped', ext: 'svg', lv: 'SD1-2', lesson: 3, title: "The Music Stopped!", ko: "공연 중에 음악이 뚝 끊겼어요", task: 'page', credit: OWN,
      pages: [
        ["Tonight is the school concert.", "Kai and Nora are onstage.", "“Are you ready?” Kai asks."],
        ["The music starts.", "Kai and Nora spin in circles.", "They wave their arms to the music."],
        ["Then it is quiet.", "The music stopped!"],
        ["Kai looks at Nora. Nora looks at Kai.", "The audience looks at them too.", "What can they do now?"],
        ["Mr. Park pushes a button.", "He pushes it again.", "“It doesn't work!” he says."],
        ["Clap. Clap. Clap, clap, clap!", "Someone is clapping.", "It is a little girl!"],
        ["Her mom claps too. Then her dad claps.", "Soon everyone in the audience claps to the beat."],
        ["Nora smiles. “That's our music!”", "Kai steps to the beat.", "They jump up high and spin again."],
        ["The dance ends, and everyone shouts, “Hooray!”", "“Who made the music?” Mr. Park asks.", "Kai points at the audience. “They did!”"]],
      quiz: [
        ["What happens in the middle of the dance?", ["Nora falls down.", "The music stops.", "The lights go out."], 1],
        ["Who claps first?", ["a little girl", "Mr. Park", "Kai"], 0],
        ["Kai says, “They did!” Who are “they”?", ["the teachers", "Kai and Nora", "the people in the audience"], 2]] },
    { id: 'rain-song', dir: 'rain-song', ext: 'jpg', lv: 'SD1-2', lesson: 4, title: "Singing in the Rain", ko: "노래를 부르면 비가 와요", task: 'page',
      credit: { by: '글: Mala Kumar, Manisha Chaudhry · 그림: Rajiv Eipe', pub: '© Pratham Books, 2015 · StoryWeaver', src: FKB + '2019/09/Singing-in-the-Rain-FKB-Stories.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요. 잘못된 철자 하나를 고쳤어요.' },
      pages: [
        ["Singing in the Rain"],
        ["Sukhiya Kaka lived in a village called Bitauna.", "Bitauna was famous all over Rajasthan for its singers.", "No celebration was complete without Sukhiya Kaka's sweet songs.", "Today he had been invited to village Jhalaura."],
        ["Sukhiya Kaka twirled his big moustache and set off.", "He was singing raag Malhar. ...Come to me o rolling clouds..."],
        ["Suddenly, he heard, dhupp dhupp dhupp dhupp!", "Was someone giving a beat to his song?", "Dinoo, the dinosaur came running towards him.", "Sukhiya Kaka was so happy to see him!"],
        ["You don't get such a BIG listener every day! ...", "Come to me o rolling clouds, shower me with lovely rain!", "Sukhiya Kaka and Dinoo sang a duet and did a little jig to keep time."],
        ["The clouds just had to listen to them!", "Lightning flashed and the wind danced.", "Dark clouds came rolling in.", "Sukhiya Kaka and Dinoo laughed with joy."],
        ["As the rain came pouring down, Sukhiya Kaka and Dinoo shared a small umbrella.", "Then off they went to Jhalaura following the smell of yummy pakoras, singing ...O thank you for the lovely rain...O..la la la."]],
      quiz: [
        ["Who runs to Sukhiya Kaka?", ["a lion", "a dinosaur", "a cow"], 1],
        ["What do Sukhiya Kaka and Dinoo do together?", ["They sing and dance.", "They read a book.", "They go to sleep."], 0],
        ["What happens after they sing?", ["It snows.", "The sun gets hot.", "It rains."], 2]] },
    { id: 'pizza-7', dir: 'pizza-7', ext: 'svg', lv: 'SD1-2', lesson: 5, title: "Pizza for Number 7", ko: "길 잃은 피자 배달원을 도와줘요", task: 'page', credit: OWN,
      pages: [
        ["Dani is from Brazil.", "His family moved here last week.", "He doesn't know anyone yet."],
        ["Dani is by his front door.", "A woman stops her bike.", "She has a pizza box."],
        ["“Excuse me,” she says. “Where is number 7?”", "“I just started this job. I'm lost!”", "“I'm new here too,” Dani says."],
        ["“But I can help you,” says Dani.", "“Let's look at the numbers.”", "Here is number 3. Here is number 5."],
        ["They walk by the bakery.", "They walk by the hair salon.", "There are no numbers here!"],
        ["They go back to number 5.", "But the next house is number 9!", "“Where is number 7?” the woman asks."],
        ["Dani looks behind a big tree.", "There is a house with a blue door.", "“Here it is! Number 7!” he exclaims."],
        ["Knock, knock! A boy opens the door.", "“My pizza!” he says. “No one can find my house!”", "“I can!” says Dani."],
        ["“Do you want some pizza?” the boy asks.", "Now Dani knows where number 7 is.", "And he has a new friend!"]],
      quiz: [
        ["Why is the woman lost?", ["Her bike is broken.", "She is new at her job.", "It is dark outside."], 1],
        ["Where is number 7?", ["behind a big tree", "next to the bakery", "in the hair salon"], 0],
        ["What does Dani get at the end?", ["a new bike", "a new job", "a new friend"], 2]] },
    { id: 'laundry-day', dir: 'laundry-day', ext: 'jpg', lv: 'SD1-2', lesson: 6, title: "Laundry Day", ko: "온 동네가 빨래하는 날", task: 'page',
      credit: { by: '글: Mathangi Subramanian · 그림: Shambhavi Singh', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2019/03/laundry-day_FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글만 있던 쪽을 그림 쪽과 합쳤어요.' },
      pages: [
        ["Laundry Day"],
        ["My name is Mary.", "This is where I live."],
        ["Today is a new day.", "That means it's time to do the washing."],
        ["Everyone's arms are covered in bubbles."],
        ["Soapy puddles make rainbows in the streets."],
        ["Grace Aunty washes her uniform.", "Tomorrow she will wear it to her clinic."],
        ["Jauna Aunty hangs up the blanket her grandmother wove in her village.", "The yarn is dyed the colours of Jauna Aunty's home."],
        ["Fatima Aunty's line is draped with scarves.", "They will smell sweet when she wraps them around her head."],
        ["Zakir Chacha's autowalla uniform hangs outside his house.", "He sews a missing button onto the clean shirt."],
        ["At Geetha Aunty's house, cotton saris sway in the breeze.", "They sound like birds flapping their wings."],
        ["Joseph Uncle's line is covered with socks.", "They keep his feet warm during his shift as a security guard."],
        ["My brother, David, and I start washing our school uniforms.", "We scrub away the ink stains on the pockets and the chalk dust on the sleeves."],
        ["Tomorrow, our clothes will get dirty again.", "But right now, everything is clean."]],
      quiz: [
        ["What is everyone doing today?", ["cooking dinner", "washing clothes", "painting a house"], 1],
        ["What does Zakir Chacha sew onto his shirt?", ["a button", "a pocket", "a flower"], 0],
        ["What will happen to the clothes tomorrow?", ["They will be gone.", "They will be too small.", "They will get dirty again."], 2]] },
    { id: 'cat-map', dir: 'cat-map', ext: 'svg', lv: 'SD1-2', lesson: 7, title: 'The Cat with a Map', ko: '지도를 가진 고양이를 따라가요', task: 'page', credit: OWN,
      pages: [
        ['Hana moved here last week.', "She doesn't know the neighborhood yet."],
        ['Someone knocks on the door.', 'Knock, knock!', 'Hana opens it.', 'It is a cat!'],
        ['The cat has a small bag.', 'In the bag, there is a map.', '“Is this your map?” Hana asks.', 'The cat jumps up and walks away.', '“Wait for me!” Hana shouts.'],
        ['She follows the cat around the neighborhood.', 'They walk by the hair salon.', 'A woman waves.', 'Hana waves back.'],
        ['They stop at the stationery store.', "“Hi, Button!” a boy says. “Who's your friend?”", "“I'm Hana,” she says. “I just moved here.”", "“I'm Leo,” the boy says. “Button greets everyone!”"],
        ['Hana looks at the map.', 'There is a red star on it.', '“What is this place?” she asks.', '“I know!” Leo says. “Follow me!”'],
        ['It is the bakery!', 'Button sits down by the door.', 'The baker laughs and gives Button a fish.'],
        ['“Button shows new people around,” the baker says.', '“Then I give him a fish. Welcome, Hana!”'],
        ['At home, Hana takes a clean paper.', 'She draws the roads and the stores.', 'She draws two new friends too.']],
      quiz: [
        ["What is in the cat's bag?", ['a fish', 'a map', 'a donut'], 1],
        ['Where is the red star on the map?', ['the hair salon', 'the stationery store', 'the bakery'], 2],
        ['Why does the baker give Button a fish?', ['Button shows new people around.', 'Button is lost.', 'Button draws a map.'], 0]] },
    { id: 'make-things', dir: 'make-things', ext: 'jpg', lv: 'SD1-2', lesson: 8, title: "I Can Make Things!", ko: "나는 그리고 만들 수 있어요", task: 'page',
      credit: { by: '글: Mini Shrinivasan · 그림: Tanvee Nabar', pub: '© Pratham Books, 2013 · StoryWeaver', src: FKB + '2019/11/FKB-Stories-I-Can-Make-Things.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 빈 곳을 잘라 냈어요. 글을 그림 밖으로 옮겼어요.' },
      pages: [
        ["I Can Make Things!"],
        ["I am a big boy now.", "I can draw and I can make things."],
        ["I draw my mother, she sits still."],
        ["I draw my sister, she does not sit still."],
        ["I draw many things."],
        ["But I am told not to draw on the wall."],
        ["I can make things."],
        ["I make a drawing of a cat, she is fat."],
        ["I make a fish.", "It is small."],
        ["I make paper boats, birds and planes."],
        ["I make houses and trains."],
        ["My sister makes a mess!", "I can make many things.", "But my sister cannot!"]],
      quiz: [
        ["Who sits still for the boy?", ["his sister", "his mother", "his cat"], 1],
        ["Where can't the boy draw?", ["on the wall", "on paper", "at the table"], 0],
        ["What does his sister make?", ["a train", "a fish", "a mess"], 2]] },
    { id: 'busy-day', dir: 'busy-day', ext: 'jpg', lv: 'SP1-2', lesson: 1, title: "A Very Busy Day", ko: '엄마와 시내로 쇼핑을 가요', task: 'retell', credit: { by: '글: Chisanga Mukuka · 그림: El Marto · 디자인: Christian Mokuba · 편집: Joey Kok', pub: '© Book Dash, 2019 · bookdash.org', src: FKB + '2020/05/a-very-busy-day_en_BookDash-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림을 자르고 크기를 줄였어요. 글을 그림 밖으로 옮겼어요.' },
      pages: [
        ["A Very Busy Day"],
        ["Today is a very busy day!", "Mama and I have lots of things to do and see."],
        ["We walk to the station and find people in a queue.", "Old people and young people, loud people and quiet people, all going to town."],
        ["Through the minibus window, I see cars driving by.", "Fast cars and slow cars, big cars and small cars."],
        ["There are so many buildings in town!", "Tall ones and short ones, glass ones and brick ones, everywhere I look."],
        ["Mama and I walk in and out of shops.", "Shops for clothes and shops for books, shops for bags and all sorts of things."],
        ["Mama tries on some shoes.", "Red shoes and green shoes, high shoes and low shoes."],
        ["Hello! Bonjour! Ola! Jambo!"],
        [],
        ["In a big store, we fill a trolley with food.", "Boxes of cereal, and sacks of fruit.", "Bags of flour and bottles of juice."],
        ["Mama shows me the toys and asks me to choose!", "There are soft toys and round toys, loud toys and fast toys."],
        ["Today we've bought lots of things!", "Bags of food and bags of clothes.", "A pair of shoes and even some treats."],
        ["Back at home, in our quiet house, I take out the special gift that Mama bought just for me!"]],
      quiz: [
        ["Where do the girl and Mama go?", ["to town", "to school", "to the beach"], 0],
        ["What does Mama try on?", ["hats", "shoes", "shirts"], 1],
        ["What does the girl do at the end?", ["She goes back to the store.", "She makes dinner.", "She takes out her special gift."], 2]] },
    { id: 'missing-money', dir: 'missing-money', ext: 'svg', lv: 'SP1-2', lesson: 2, title: "The Case of the Missing Money", ko: '사라진 용돈의 범인을 찾아요', task: 'retell', credit: OWN,
      pages: [
        ["Jisu opened her wallet. It was empty again!", "“My allowance is gone!” she shouted. “Someone took it!”"],
        ["Her brother Jun put on his detective hat.", "“I don't see a thief,” he said. “But I can help you find one.”"],
        ["He gave her a small notebook.", "“Write down every expense,” he said. “Don't forget anything!”"],
        ["On Monday, Jisu got ten dollars.", "She wrote the total in her notebook.", "After school, she bought a snack for two dollars. She wrote that down too."],
        ["On Tuesday, she bought a pen for one dollar and a soda for one dollar.", "On Wednesday, she bought two more snacks.", "“Snacks don't cost much,” she said."],
        ["On Thursday, Jisu opened her wallet.", "She had only two dollars!", "“The thief came back!” she shouted."],
        ["“Let's look at your notebook,” Jun said.", "They subtracted each expense from the total.", "“You have two dollars left,” Jun said. “That's right. Nobody took your money.”"],
        ["Jisu looked at the list again.", "Snack, snack, snack!", "“Oh no,” she said. “I am the thief!”"],
        ["The next week, Jisu made a plan.", "She bought only one snack, and she saved five dollars.", "“Case closed!” Jun said."]],
      quiz: [
        ["What did Jun give Jisu?", ["ten dollars", "a small notebook", "a snack"], 1],
        ["How much money did Jisu have on Thursday?", ["two dollars", "five dollars", "ten dollars"], 0],
        ["Where did Jisu's money go?", ["Jun took it.", "She lost it at school.", "She spent it on snacks and other things."], 2]] },
    { id: 'empty-jar', dir: 'empty-jar', ext: 'svg', lv: 'SP1-2', lesson: 3, title: 'The Empty Jar', ko: '망원경을 사려고 돈을 모아요', task: 'retell', credit: OWN,
      pages: [
        ['Every Friday, Grandma gave Sora five dollars.', 'By Saturday, the money was always gone.'],
        ['One afternoon, Sora saw a telescope in a shop window.', 'It cost sixty dollars.', '“Grandma, can I borrow sixty dollars?” she asked.', '“No way!” Grandma laughed. “But I can loan you this.”', 'It was an empty jar.'],
        ['“A jar?” Sora said. “Saving up will take forever!”', '“Not forever,” Grandma replied. “Just twelve weeks.”'],
        ['So Sora started saving.', 'The first week was easy.', 'The second week was hard, because her friends all bought ice cream.', 'Next, she drew a line on the jar for every five dollars.'],
        ['After six weeks, the jar was half full.', 'Then her brother Min ran in. He looked worried.', "“I broke my friend's kite,” he said.", '“I owe him ten dollars, and I only have two.”'],
        ['Sora looked at the jar for a long time.', 'Then she took out eight dollars.', '“You can pay me back,” she said. “One dollar every week.”'],
        ['Min paid her back every week, just like he promised.', 'Finally, the jar was full.', 'Sora had enough!'],
        ['That night, Sora, Min, and Grandma looked at the moon through the telescope.', '“It looks so close!” Min said.'],
        ['Sora washed the empty jar and gave it to Min.', "“It's your turn,” she said.", '“What are you saving up for?”']],
      quiz: [
        ['How much did the telescope cost?', ['five dollars', 'ten dollars', 'sixty dollars'], 2],
        ['Why did Min need money?', ["He broke his friend's kite.", 'He wanted ice cream.', 'He lost the jar.'], 0],
        ['What did Sora do at the end?', ['She bought a new jar.', 'She gave the jar to Min.', 'She borrowed more money.'], 1]] },
    { id: 'tiny-chair', dir: 'tiny-chair', ext: 'svg', lv: 'SP1-2', lesson: 4, title: "The Tiny Chair", ko: '온라인으로 의자를 주문했는데…', task: 'retell', credit: OWN,
      pages: [
        ["Mina's desk chair was broken.", "“I need a new chair,” she said."],
        ["“Do we have to go to the store?” Mina asked.", "“No,” Dad said. “Let's try shopping online.”", "He turned on the computer."],
        ["The online shop had a big selection.", "There were red chairs, green chairs, and purple chairs.", "“Look at this blue one!” Mina said. “It costs only five dollars!”"],
        ["“That's very cheap,” Dad said. “Did you check the size?”", "“It looks perfect!” Mina said. “Can we order it?”", "So they ordered the blue chair."],
        ["Two days later, a box came.", "It was a very small box.", "“Where is the rest of it?” Mina asked."],
        ["She opened the box.", "Inside, there was a beautiful blue chair.", "It was as small as her hand!"],
        ["Mina looked at the website again.", "Under the price, it said, “Chair for dolls.”", "“Oh,” she said. “I didn't read that part.”"],
        ["This time, Mina read everything.", "She checked the size, the color, and the price.", "Then they ordered a real chair."],
        ["Now Mina sits on her big blue chair.", "And who sits on the tiny chair?", "Her hamster does!"]],
      quiz: [
        ["Why did Mina need a new chair?", ["Her chair was broken.", "Her chair was too big.", "Her hamster wanted one."], 0],
        ["Why was the blue chair so cheap?", ["It was old.", "It was broken.", "It was for dolls."], 2],
        ["What did Mina do the second time?", ["She went to a store.", "She checked the size, the color, and the price.", "She ordered two chairs."], 1]] },
    { id: 'sun-off', dir: 'sun-off', ext: 'svg', lv: 'SP1-2', lesson: 5, title: "Who Turned Off the Sun?", ko: '낮인데 갑자기 어두워졌어요', task: 'retell', credit: OWN,
      pages: [
        ["It was a sunny afternoon.", "Bora and her little brother Jay played soccer in the park."],
        ["Jay kicked the ball high.", "Then he looked around. “Why is it getting dark?” he asked. “It's only two o'clock!”"],
        ["The birds stopped singing. The air felt cold.", "A street light turned on.", "“Who turned off the sun?” Jay cried."],
        ["“Don't look at the sun!” Bora said. “It can hurt your eyes.”", "“Let's go home. I can show you what is happening.”"],
        ["At home, Bora turned on a lamp.", "“Imagine this lamp is the sun,” she said.", "“The soccer ball is Earth, and the ping-pong ball is the moon.”"],
        ["Bora moved the small ball slowly around the big ball.", "“The moon goes around Earth,” she said."],
        ["Then the small ball moved between the lamp and the soccer ball.", "“Look! The moon casts a shadow on Earth!” Jay said.", "“Yes, and we are in that shadow,” Bora said. “It's called a solar eclipse.”"],
        ["Soon, light came in through the window.", "The birds started to sing again."],
        ["“So the moon did it!” Jay said. “Does it happen every day?”", "“No,” Bora laughed. “But we can play soccer every day. Let's go!”"]],
      quiz: [
        ["What happened while they played soccer?", ["It started to rain.", "It got dark.", "They lost the ball."], 1],
        ["What was the lamp in Bora's model?", ["the sun", "the moon", "Earth"], 0],
        ["When does a solar eclipse happen?", ["when Earth stops spinning", "when the sun goes around the moon", "when the moon is between Earth and the sun"], 2]] },
    { id: 'unni', dir: 'unni', ext: 'jpg', lv: 'SP1-2', lesson: 6, title: "Unni's Wish", ko: '전기가 없는 집에 사는 Unni의 소원', task: 'retell', credit: { by: '글: Meryl Garcia · 그림: Fahad Faizal', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2024/06/2406-unni-s-wish-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요. 책 뒤의 정보 글을 줄이고 퀴즈를 새로 만들었어요.' },
      pages: [
        ["Unni's Wish"],
        ["THUMP, THUMP, THUMP!", "The noise wakes up Unni and he looks out of the window.", "Some men are digging and hammering near his home. There are thick wires and wooden poles all around them.", "Unni wonders if they are building a new house in the forest."],
        ["Unni finds Amma pressing his school uniform with a clothes iron full of hot coal.", "“Amma, who are these men working outside our home?” asks Unni.", "“You'll find out soon. Now go and eat your idlis before they become cold,” replies Amma, with a mysterious smile."],
        ["After breakfast, Unni pulls on his warm uniform. “Bye, Amma!”", "Unni hurries through the forest towards the coffee estate. His best friend Ammu lives here. There she is, waving at him!", "“Let's race!” says Ammu. And off they go!"],
        ["The two friends zip through the coffee plants. They circle around the big mango tree. They hop across the stream.", "And finally, they reach the road that leads to school."],
        ["Unni listens to Ammu humming a tune as they walk to class.", "It's from her favourite cartoon show on TV. “The boy in the cartoon fights villains using his magic glasses!” she explains.", "Unni wonders when he will have a TV at home."],
        ["TRINGGGGG! The school bell rings.", "Unni and Ammu hurry to catch the bench under the fan. What a wonderful breeze!", "Unni imagines sleeping under a fan at home. It would be great in the summer!"],
        ["At break time, Unni and his friends run out to play. It's a very hot day and they soon get thirsty. They go to Kuttan Chettan's shop to buy lime juice.", "BRRR! The glass feels cold in Unni's sticky hands!", "“If we had a fridge at home, Amma's lime juice would taste this good,” Unni mumbles to himself."],
        ["Unni's head is bursting with questions. He decides to find Janaki Miss.", "“Kuttan Chettan's shop has a fridge but we don't have one at home. There's a fan at school but we don't have one in our room. Ammu has a TV at home but I don't. Why is that, Miss?” asks Unni."],
        ["“Where do you live?” Janaki Miss asks.", "“In the forest, Miss. Beyond the coffee estate.”", "“Oho! Lights, fans, fridges and TVs need electricity to work. It sounds like your home doesn't have an electricity connection.”", "“But why?” asks Unni.", "Janaki Miss replies, “Electricity comes through wires from the village power station. Since you live deep in the forest, it is difficult for the wires to reach your home.”", "Unni is disappointed."],
        ["After school, the two friends race back to Ammu's home in the coffee estate. The sun is setting.", "Ammu turns on the tubelight. “I'm going to go study now,” she says.", "“It's getting dark. Let me get home quickly. I need to light the kerosene lamp,” says Unni, sighing."],
        ["Outside their house, Unni sees his father talking to some men. It's the men who made all that noise in the morning.", "“What is happening, Acha?” Unni asks."],
        ["Everyone turns and smiles at him.", "Amma points to a switch on the wall. Unni presses the switch and...", "TA DA! THE ROOM LIGHTS UP!", "Everyone claps. This can only mean one thing...", "“I can't believe it!” says Unni. “Our house finally has electricity!”"],
        ["Unni can now study under the tubelight,", "sleep under the fan,", "drink chilled lime juice,", "and finally watch the adventures of the superhero with magic glasses!"],
        ["Did You Know?", "Electricity can be created in many ways. In India, it is mainly produced by burning coal.", "We also generate electricity from water, wind and sunlight."]],
      quiz: [
        ["Why doesn't Unni have a TV or a fan at home?", ["His home has no electricity.", "His mother does not like them.", "The shop does not sell them."], 0],
        ["What are the men near Unni's home doing?", ["building a new school", "bringing electricity to his home", "picking coffee"], 1],
        ["What happens when Unni presses the switch?", ["The bell rings.", "The TV breaks.", "The room lights up."], 2]] },
    { id: 'stage-fright', dir: 'stage-fright', ext: 'jpg', lv: 'SP1-2', lesson: 7, title: 'Stage Fright', ko: '무대가 무서운 Champa의 노래', task: 'retell',
      credit: { by: '글: Yamini Vijayan · 그림: Somesh Kumar', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2020/05/stage-fright-pratham-FKB.pdf', lic: 'CC BY 4.0' },
      pages: [
        ['Stage Fright'],
        ['Champa loves singing more than anything else in the whole wide world.', 'She sings in the bathroom. And on the roof.', 'She sings to the hills. And to the moon.'],
        ['She sings like a lion. And like a bee.', 'She sings through rain. And through heat.', 'When Champa sings, she is filled with the most marvellous feeling in the world.'],
        ["One day, when Champa sings, Basant's eyes light up.", '“I have an amazing idea!” he says.'],
        ["Basant is Champa's best friend and he is always bursting with ideas.", 'Some are terrific. And some are terrible.'],
        ['“You should sing on Annual Day!” says Basant.', '“What a terrible idea!” says Champa.', '“Why not! You love to sing.”', "Champa hasn't told Basant about the only time she got on stage and nearly fainted with fear."],
        ["“I...I can't sing in front of so many people. I don't even sing in front of Ma and Pa!”", '“You do sing around me! All you need is a little practice, Champa.”'],
        ['“Should I?”', '“YES! YES! YES!”', '“What if Mahi and Paras laugh at me?”', "“If they do, it just makes them silly and mean. You're an amazing singer.”"],
        ['The very thought of singing in front of a crowd fills her stomach with butterflies.', 'Champa is excited and terrified at the same time.', 'But she loves singing so much! She decides to give it a try.'],
        ['Champa practises long and hard.', 'She rolls out of bed with a soft hum.'],
        ['She sings while multiplying and dividing.'],
        ['She makes her voice go up and down and down and up while taking the goats out to graze.'],
        ['She sings through her mouth.', 'She sings through her nose.', 'She even sings upside down!'],
        ["Everyone at home is excited about Champa's big day. They give her advice.", '“Take looooong and deep breaths before you sing.”', '“Give the audience your widest smile. Just be yourself.”', '“Throw a broken plate at the door and eat 12 grapes. For luck!”'],
        ['The day before her performance, Champa holds a special rehearsal.', 'It is a roaring success!'],
        ["Finally, it's Annual Day.", 'Champa is wearing the sweater that her grandfather knit specially for the show.'],
        ["When it's her turn to sing, her tongue feels rubbery.", 'The stage is too big! The lights are too bright!', 'There are too many people in the audience!', "Champa's throat tightens and her hands are clammy."],
        ['She remembers to smile at the audience.', 'When she begins to sing, out comes a whisper.', 'It is as if someone has swallowed her voice!'],
        ['Champa takes a long and deep breath and tries again...'],
        ['...and out comes a SQUEAK!', 'There is a loud gasp from the audience.', "Champa's heart pounds loudly. Thud! Thud! Thud!", 'Her head starts to spin.'],
        ["That's when she sees Basant, waving wildly at her.", 'She is so glad to see him.', 'So she tries again.'],
        ['At first, the song comes softly.', 'Although her voice is shaky, it sounds somewhat right.', 'Then slowly, the music flows out of her, smooth and strong and melodic.', 'It does not matter that the stage is too big. Or that the lights are too bright.', 'Or even that the audience has a LOT of people.'],
        ['Champa lets her voice go wild and free.', 'And as she does, she is filled with the most marvellous feeling in the world.']],
      quiz: [
        ['Why does Champa say no to singing on Annual Day at first?', ['She does not like songs.', 'She is afraid of singing on stage.', 'She is too busy with the goats.'], 1],
        ['What happens when she first begins to sing on the big day?', ['Only a whisper comes out.', 'Everyone sings with her.', 'The lights go off.'], 0],
        ['What helps Champa try again?', ['She eats 12 grapes.', 'Her teacher sings for her.', 'She sees Basant waving at her.'], 2]] },
    { id: 'lamplighter', dir: 'lamplighter', ext: 'svg', lv: 'SP1-2', lesson: 8, title: "The Last Lamplighter", ko: '거리의 불을 켜던 할아버지', task: 'retell', credit: OWN,
      pages: [
        ["Long ago, the city streets were dark at night.", "Every evening, Grandpa Tom walked along the streets with his long pole."],
        ["He stopped at every street light and turned on the gas.", "One by one, the lights glowed.", "“Good evening, Tom!” people called."],
        ["His granddaughter Lucy liked to help him. She carried the oil lamp.", "“You keep the city safe, Grandpa,” she said."],
        ["One day, workers put up new electric lights.", "They were bright, and they turned on all by themselves."],
        ["The city didn't need lamplighters anymore.", "Grandpa placed his long pole by the door.", "“My job is finished,” he said."],
        ["Then, one winter night, a big storm hit the city.", "Crack! All the electric lights turned off."],
        ["The streets were dark and dangerous again.", "“People can't find their way home,” Lucy said. “Do we still have our oil lamps?”", "Grandpa smiled. “We do!” he said."],
        ["Grandpa and Lucy placed oil lamps along the street.", "One by one, the lights glowed.", "People followed them and walked home safely."],
        ["The next morning, the electric lights worked again.", "But people still remembered that night.", "“Thank you, Tom!” they called. “You are still our lamplighter!”"]],
      quiz: [
        ["What was Grandpa Tom's job?", ["He sold oil lamps.", "He fixed houses.", "He turned on the street lights."], 2],
        ["Why did Grandpa's job finish?", ["The city put up electric lights.", "He moved to a new city.", "He lost his long pole."], 0],
        ["What did Grandpa and Lucy do on the night of the storm?", ["They stayed at home.", "They placed oil lamps along the street.", "They fixed the electric lights."], 1]] },
    { id: 'sold-out', dir: 'sold-out', ext: 'svg', lv: 'SP2-2', lesson: 1, title: "Sold Out!", ko: "레모네이드가 너무 잘 팔려서 생긴 일", task: 'retell', credit: OWN,
      pages: [
        ["It was the hottest day of the summer.", "Ruby and her brother Max set up a lemonade stand.", "“One dollar per cup,” Ruby wrote on the price tag."],
        ["Soon there was a long line.", "“This is a lifesaver!” said a jogger.", "In one hour, they sold twenty cups."],
        ["“We're the most popular stand in town!” Max cried out.", "“But we only have ten cups left. What if we run out?”"],
        ["“Let's raise the price,” Ruby said.", "“Then the lemonade won't be gone so fast, and we'll make more money.”", "She crossed out $1 and wrote $5."],
        ["A boy looked at the new price tag.", "“Five dollars? It was one dollar ten minutes ago!”", "“That's not fair,” he complained, and he walked away."],
        ["One by one, the people in line left.", "Ruby waited. Max waited.", "The ice began to melt."],
        ["“Nobody wants expensive lemonade,” Max said.", "Ruby thought hard.", "“Ten cups at five dollars is fifty dollars. But zero cups is zero dollars!”"],
        ["She picked up the pen again.", "“Two dollars per cup,” she wrote, “with a free cookie.”", "The boy came back. “Now that's fair!” he said."],
        ["By four o'clock, everything was gone.", "Max made a new sign: SOLD OUT!", "Ruby was relieved. “Tomorrow,” she said, “let's buy more lemons before we raise the price.”"]],
      quiz: [
        ["Why did Ruby raise the price the first time?", ["The lemons were too expensive.", "She didn't want the lemonade to run out fast.", "Max asked her to."], 1],
        ["What happened when the price was five dollars?", ["People left the line.", "The line got longer.", "The boy bought two cups."], 0],
        ["What did people get for two dollars?", ["two cups of lemonade", "a bag of lemons", "lemonade and a cookie"], 2]] },
    { id: 'lime-juice', dir: 'lime-juice', ext: 'jpg', lv: 'SP2-2', lesson: 2, title: "Let's Make Some Lime Juice!", ko: "눈금을 그려 라임 주스를 만들어요", task: 'retell',
      credit: { by: '글: Nandini Bajpai · 그림: Niloufer Wadia', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2020/01/FKB-Stories-let-s-make-some-lime-juice.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 빈 곳을 잘라 냈어요. 글을 그림 밖으로 옮겼어요.' },
      pages: [
        ["Let's Make Some Lime Juice!"],
        ["After school, we play under the peepal tree.", "Langri-taang, poshampa, ankh-micholi, stapu, oonch-neech, pithoo, eye-spy and more."],
        ["Near the tree is Raju Uncle's chai shop.", "When it is very hot, he leaves a jug of lime juice and glasses for us."],
        ["How do we divide the lime juice equally among the eight of us?", "Aman has a piece of string in his pocket.", "We cut it so it is the same length as the drink inside the jug."],
        ["We fold the string into two.", "Then we fold the doubled string two more times.", "Now we have eight equal parts.", "We keep the folded string against the jug and mark equal sections on the jug."],
        ["Manu and Sara lift the jug together and pour the lime juice carefully into glasses."],
        ["It is delicious, and we want some more.", "“You can make some,” Raju Uncle says.", "“The recipe is on the board.”"],
        ["Lime Juice Recipe", "1/10 lemon juice", "2/10 sugar syrup", "7/10 cold water", "Stir well and serve."],
        ["We have water, sugar syrup and lime juice, but we don't know how to measure things out of ten."],
        ["Guria says, “We have eight sections marked. Let's mark two more and we will have ten sections.”"],
        ["Alok pours the lime juice till the first mark.", "I pour two portions of sugar syrup so that the mixture goes up to the third mark.", "Manu pours the cold water till the 10th mark."],
        ["We pour out eight glasses of lime juice.", "We have some juice left.", "We pour it into a big glass for Raju Uncle."],
        ["“Shabash!” says Raju Uncle.", "“This is the best lime juice I have tasted. But it will taste even better with some hot pakoras.”", "“Hooray! Thank you, Raju Uncle!”"]],
      quiz: [
        ["How do the children share the juice equally the first time?", ["They use a big spoon.", "They fold a piece of string.", "They ask a teacher."], 1],
        ["Why do they mark two more sections on the jug?", ["The recipe uses ten parts.", "Two more friends come.", "The jug is broken."], 0],
        ["Who gets the big glass of juice at the end?", ["Guria", "Manu", "Raju Uncle"], 2]] },
    { id: 'pickle-ice', dir: 'pickle-ice', ext: 'svg', lv: 'SP2-2', lesson: 3, title: "Pickle Ice Cream", ko: "세상에 없던 아이스크림 맛", task: 'retell', credit: OWN,
      pages: [
        ["Theo and Ivy's mom had a small ice cream shop.", "It sold vanilla, chocolate, and strawberry."],
        ["Then a new shop opened across the street.", "It had thirty flavors!", "“We need something unique,” Mom sighed."],
        ["“Let's invent a new flavor,” Ivy suggested.", "They tried carrot. They tried cheese.", "“Yuck!” said Theo. “Let's not try that again.”"],
        ["It was so hard to come up with a good flavor.", "“Take a break,” said Mom.", "Theo opened a jar of pickles for a snack."],
        ["Just then, the cat jumped onto the counter.", "The jar fell over. Splash!", "A handful of pickles landed in the vanilla ice cream."],
        ["“Oh no!” Theo gasped.", "Ivy shrugged. She took a spoon and tasted it.", "It was sweet. It was sour. It was awesome!"],
        ["They put up a sign: PICKLE ICE CREAM. TRY IT IF YOU DARE!", "People laughed at the sign.", "Then a man came in. “I'll try it,” he said."],
        ["He took a big bite, and his eyes opened wide.", "“That's the strangest thing I've ever tasted,” he said.", "“Can I have another one?”"],
        ["The next day, the line went around the corner.", "“You two are geniuses!” Mom exclaimed.", "“Thank the cat,” said Theo. “She invented it!”"]],
      quiz: [
        ["Why did the family need a new flavor?", ["Their freezer was broken.", "A new shop had many flavors.", "Mom didn't like vanilla."], 1],
        ["How did the pickles get into the ice cream?", ["The cat knocked the jar over.", "Ivy put them in.", "Mom used the wrong jar."], 0],
        ["What did the man think of pickle ice cream?", ["He hated it.", "He thought it was too spicy.", "It was strange, but he wanted more."], 2]] },
    { id: 'stitch-in-time', dir: 'stitch-in-time', ext: 'jpg', lv: 'SP2-2', lesson: 4, title: "A Stitch in Time", ko: "버리지 않고 고쳐 써요", task: 'retell',
      credit: { by: '글: Himadri Das, Veena Prasad · 그림: Ankitha Kini', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2019/03/a-stitch-in-time_FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 일부는 잘라 썼어요. 글을 그림 밖으로 옮기고, 그림이 거의 없는 쪽에는 옆쪽 그림을 넣었어요. 띄어쓰기와 철자도 조금 고쳤어요.' },
      pages: [
        ["A Stitch in Time"],
        ["Khrrrrrrr...", "“Oh no,” wails Shyam.", "The seams of his favourite shirt have come apart.", "“I can't wear this shirt anymore, Thatha!”"],
        ["“Of course you can, silly,” his grandfather says.", "“We can repair it!”", "Thatha takes a needle and a spool of blue thread.", "He shows Shyam how to stitch the seams together."],
        ["Shyam's friend Shrisha has come home.", "“Let's go cycling,” she says.", "“In a minute,” says Shyam.", "“Let me iron my shirt first.”", "He switches on the iron box.", "But the light doesn't glow, and the iron remains cold.", "“Ufff! I'll just wear the crumpled shirt,” grumbles Shyam."],
        ["“I was at the Repair Mela last week,” says Shrisha.", "“George Uncle, who teaches chemistry in my brother's college, was repairing an iron box. I watched what he was doing very closely. Let's try to set it right! Do you have a screwdriver?”"],
        ["Shyam hunts in the cupboard and gets a screwdriver.", "Shrisha unscrews the back of the iron.", "“See this wire? When you switch on the power, electric current passes through it and heats up the iron plate. This process is called conduction,” says Shrisha."],
        ["“And this small thing is the thermostat. It makes sure that the iron doesn't get too hot. If the heat goes way up, it just cuts off the power. The red light goes out. When the iron cools down, the current flows again and the light comes on.”"],
        ["“Other heating devices must work the same way, right? Geysers, kettles, ovens?”", "But Shrisha is not listening.", "She's peering into the iron."],
        ["“What's wrong?” asks Shyam.", "“I don't think I can repair it.”", "“Oh no! Appa and Amma will scold us when they see what we have done to the iron box!”", "“We'll take it to the Repair Mela! They'll help us.”"],
        ["Before Shyam's parents can ask them about the iron box, he and Shrisha take it and sneak out on their cycles to the Repair Mela."],
        ["“Aunty, can you help us repair this iron box?” Shrisha asks Anupama Aunty.", "“What's wrong with it?”", "“It won't switch on!” says Shrisha.", "Anupama Aunty takes out a little box with wires and knobs.", "“This is a multimeter,” she says.", "“It checks if all parts of the iron are allowing electric current to flow. Let's start with the plug.”"],
        ["Next, she tests all the other parts, until she comes to a small wire.", "“See this wire next to the plug? It's broken, even though it doesn't look damaged—there's your problem!”"],
        ["She cuts out the old wire and plug, and fixes a new wire and plug to the iron box.", "“Let's test it.”", "She switches it on, and the light glows."],
        ["After helping out at the Mela and observing repairs for a while, they decide to head home."],
        ["“Oh no, the rear tyre has a puncture. Let's take it to Manigandan Anna!” says Shrisha.", "“Puncture? No problem,” says Manigandan Anna, who has a small cycle repair shop in the neighbourhood.", "He has been invited to the Repair Mela."],
        ["He turns the cycle upside down.", "He takes a pair of tyre levers and pries the tyre away from the metal rim.", "Soon the inner tube is out.", "“Can you see a hole anywhere?” Anna asks the children.", "They can't.", "“Then how do you tell where the puncture is?” he asks.", "The children look at him cluelessly."],
        ["He immerses the tube, part by part, in a tub half-filled with water.", "At one point, they see small bubbles rising.", "“See? That's where the hole is!”", "He cuts a small piece of rubber from an old tube.", "After rubbing the surface of the tube around the hole with sandpaper, he applies a rubber adhesive to the tube and the piece of rubber."],
        ["“Come, seal this,” he says.", "Shyam puts the piece of rubber on the hole and presses it down.", "“If not for professionals who fix cycles, umbrellas, footwear and other things, we would have mountains of waste all over!” says Shyam."],
        ["The tyre is fixed, the iron is fixed and Shrisha and Shyam ride back home.", "It is a day well spent!"]],
      quiz: [
        ["Why do Shyam and Shrisha go to the Repair Mela?", ["to buy a new shirt", "to get help with the iron box", "to sell a cycle"], 1],
        ["What was wrong with the iron box?", ["A small wire was broken.", "It was full of water.", "It was too hot."], 0],
        ["How does Manigandan Anna find the hole in the tube?", ["He looks with a flashlight.", "He listens to the tyre.", "He puts the tube in water."], 2]] },
    { id: 'cycling', dir: 'cycling', ext: 'jpg', lv: 'SP2-2', lesson: 5, title: "Shikari's Cycling Adventure", ko: "자전거로 델리까지 간 진짜 이야기", task: 'retell',
      credit: { by: '글: Payoshni Saraf · 그림: Allen Shaw', pub: '© Pratham Books, 2020 · StoryWeaver', src: FKB + '2021/07/shikari-s-cycling-adventure-pratham-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 빈 곳을 잘라 냈어요. 글을 그림 밖으로 옮기고, 지도 쪽은 뺐어요. 철자를 조금 고쳤어요.' },
      pages: [
        ["Shikari's Cycling Adventure"],
        ["Shikari just could not stay still.", "He loved playing football, hockey, kabaddi, cricket and enjoyed running and cycling.", "His real name was Shivaprakash, but because his hometown was Shikaripura, his friends called him Shikari."],
        ["Shikari worked at a sports store after graduating from college.", "The work kept him busy but he was bored.", "He longed to play sports and was always dreaming of adventure.", "It seemed to Shikari that his life had suddenly taken a pause.", "Until one day, Shikari heard something on the radio.", "“India is hosting the Asian Games.”"],
        ["“Delhi,” Shikari thought, “I have never been to Delhi and I must go to see the Games!”", "A brilliant idea entered his mind.", "The idea of a thrilling adventure.", "A thrilling cycling adventure!", "“What if I cycle till Delhi? I have never cycled so far. It will be exciting to travel through new cities and towns.”", "His friend Richard offered him his cycle for the trip."],
        ["Shikari wrote a letter to his parents to seek their permission.", "At first, they were hesitant.", "It was such a long journey and there were no mobile phones back then.", "But seeing his enthusiasm, they gave in."],
        ["Shikari started training.", "He ran 20 km every week.", "He cycled 70 km every week.", "He exercised to make his muscles stronger.", "He ate fruits, nuts and paneer and drank milk every day.", "He packed lightly, but smartly.", "He bought tickets to the Asian Games.", "He mapped his travel route on a map.", "Shikari could not wait to start!", "Finally, he was ready."],
        ["October 1982 Day 01 Bangalore, Karnataka", "One bright morning, Shikari set off for Delhi on his cycle.", "His parents and friends came to see him off.", "Shikari's adventure had truly begun.", "Click Claak, Click Claak, squeak"],
        ["Day 02 Gauribidanur, Karnataka", "All the people in the town gathered around when they saw Shikari on a cycle with luggage.", "They introduced him to Basavraj who had gone on an all-India cycle expedition the previous year.", "“Would you like to join me on this trip, Basav?” Shikari asked.", "“Yes!” Basav said excitedly.", "Shikari was happy, he liked Basav's company.", "In two days, the two men set out towards Delhi together."],
        ["Day 06 Penukonda, Andhra Pradesh", "Shikari and Basav started their days early.", "After a light breakfast, they started pedalling.", "Click Claak, Click Claak.", "They took a break for lunch and were off again.", "Click Claak, Click Claak.", "They took a short nap and pedalled again until sunset.", "Click Claak, Click Claak"],
        ["Day 10 Kurnool, Andhra Pradesh", "They cycled 100 kms every single day.", "Click Claak, Click Claak.", "At night, they would sleep wherever they could find space – railway stations, guest houses, temples or homes of kind strangers.", "Each day and each night was a new adventure."],
        ["Day 14 Hyderabad, Andhra Pradesh", "Shikari and Basav noticed dark clouds gathering over their heads.", "The wind started to blow strong and loud.", "Hisss… hisss…", "Thunder rumbled through the sky as it rained heavily.", "Before they knew it, they were in the middle of a storm.", "The two men did not have raincoats.", "An idea struck them - why not make a raincoat on their own?", "They bought big plastic sheets from a shop, cut holes for their arms and neck and aaha!", "A makeshift raincoat was ready."],
        ["They pedalled on.", "Click Claak, Click Claak.", "Click Claak, Click Claak"],
        ["Day 16 Nagpur, Maharashtra", "When the road was steep, Shikari and Basav had to stop pedalling and push the cycle uphill.", "They saw snakes, bison, deer and jungle cats along forest roads.", "Click Claak, Click Claak, Click Claak, Click Claak"],
        ["Day 18 Narsinghpur, Madhya Pradesh", "It was a bank holiday, and the two friends did not have any money left.", "They were tired and hungry.", "“Where are you two headed?” a cycle-shop owner asked them.", "After hearing them out, the shop owner offered them tea and lunch.", "He also gave them Rs.100 for the journey ahead.", "“How will we ever repay you? Thank you for helping us,” said Shikari with tears in his eyes.", "They set out for their next destination.", "Click Claak, Click Claak, Click Claak, Click Claak"],
        ["Day 23 Delhi", "Click Claak, Click Claak, Click Claak, Click Claak.", "Shikari and Basav cycled by the majestic India Gate.", "Yes!", "They had made it to India's capital, Delhi.", "The many days of cycling in the harsh sun, the difficulties they had faced and the pain in their legs all seemed to disappear.", "Now Delhi and the Asian Games awaited them."],
        ["November 1982 Day 27 Delhi", "The Asian Games began with pomp and show.", "The two friends saw boxing and badminton matches.", "They saw world athletes competing in wrestling and gymnastics.", "The Games mascot Appu smiled from the stadium walls as they watched tennis and volleyball matches.", "They were amazed at the strength of the weightlifters and the agility of the swimmers."],
        ["The Women's Hockey Finals was a thrilling match between India and South Korea.", "Shikari was at the edge of his seat throughout the match.", "India won and he was overjoyed.", "Shikari now looked forward to going back home."],
        ["Meet the real Shikari", "This story is inspired by Shivaprakash Honnashettar's real-life adventure of cycling from Bangalore to Delhi for the Asian Games in 1982.", "He was 25 years old then.", "Mr Shivaprakash recently retired as the Sports Secretary of St. Joseph's Boys' High School in Bangalore."]],
      quiz: [
        ["Why did Shikari want to go to Delhi?", ["to find a new job", "to see the Asian Games", "to visit his parents"], 1],
        ["What did the two men do when it rained heavily?", ["They made raincoats from plastic sheets.", "They took a train.", "They went back home."], 0],
        ["How did the cycle-shop owner help them?", ["He gave them a new cycle.", "He went to Delhi with them.", "He gave them food and money."], 2]] },
    { id: 'no-rules', dir: 'no-rules', ext: 'svg', lv: 'SP2-2', lesson: 6, title: "The Town with No Rules", ko: "교통 규칙이 하루 사라진 마을", task: 'retell', credit: OWN,
      pages: [
        ["The people of Bell Town were tired of traffic rules.", "“Stop here! Wait there! Drive slowly!” they complained.", "“Fine,” said the mayor. “Tomorrow, there will be no rules.”"],
        ["In the morning, the police officers covered every road sign.", "The traffic signals went dark.", "“Hooray!” the drivers shouted."],
        ["Mr. Finch drove on the left. Mrs. Ortiz drove on the right.", "Honk! Honk!", "They met in the middle, and no one would move."],
        ["A green car sped through a puddle. Splash!", "Two people on foot were all wet.", "“You must not splash us!” a woman cried.", "“There's no rule today!” the driver shouted back."],
        ["Lily wanted to go to school on foot.", "But no car stopped for her.", "She waited and waited at the side of the road."],
        ["Then there was an emergency. The bakery was on fire!", "A fire engine had to get there fast.", "But cars were everywhere, and it couldn't get through."],
        ["Lily opened her red umbrella and held it up high.", "“STOP!” she shouted from the side of the road.", "The drivers were surprised. One by one, they stopped."],
        ["“You go back! You wait there!” Lily called.", "Everyone obeyed, and the fire engine passed safely.", "The firefighters put out the fire. Only the bread was burned."],
        ["The next morning, the road signs were back.", "“Rules don't just stop us,” said the mayor. “They protect us.”", "And by the school, there was a new sign. It had a red umbrella on it."]],
      quiz: [
        ["Why did the mayor take away the rules?", ["The road signs were old.", "People complained about them.", "The police officers were sick."], 1],
        ["Why couldn't the fire engine get to the bakery?", ["Cars were in the way.", "It had no water.", "The driver was lost."], 0],
        ["How did Lily stop the cars?", ["She called the mayor.", "She used a traffic signal.", "She held up an umbrella and shouted."], 2]] },
    { id: 'slip-slide', dir: 'slip-slide', ext: 'jpg', lv: 'SP2-2', lesson: 7, title: "Slip and Slide", ko: "눈 언덕에서 미끄러진 일곱 자매", task: 'retell',
      credit: { by: '글: Naresh R · 그림: Isaac Gergan, Sirawon Khathing', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2021/08/slip-and-slide-Pratham-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 빈 곳을 잘라 냈어요. 글을 그림 밖으로 옮기고, 마지막 두 쪽을 합쳤어요.' },
      pages: [
        ["Slip and Slide"],
        ["Look, it snowed last night!", "As the sun rises, seven sisters wake up in their house."],
        ["“Come, let's play,” Parvati says.", "“Are we going to slide down the slope?” Chiya asks.", "“YES!” yells Resam."],
        ["Parvati is first.", "She sits on her snowboard.", "“Ready… One, two, three, GO!”", "Parvati pushes with her hands.", "She slides smoothly down the slope.", "“Wheeee!” she shouts, giggling."],
        ["Resam and Chiya are next.", "Chiya looks nervous.", "“Come with me,” says Resam.", "They hold hands and walk downhill.", "They count their steps.", "Their shoes leave prints in the snow."],
        ["Uttara is fourth.", "She looks down at her sisters.", "She is not afraid!", "She crawls carefully down the slope on her hands and knees.", "“Very good,” says Parvati.", "“Some day you'll climb high mountains, Uttara.”"],
        ["Purva is fifth.", "She tumbles and rolls like a snowball, all the way down the slope.", "It is a funny sight and the girls laugh."],
        ["Varsha is sixth.", "She lies on her stomach and slowly slides down the slope."],
        ["Suddenly, the sky grows dark and it turns windy.", "There's a storm coming!", "“Girls, come back inside,” Mama shouts."],
        ["Uttara is scared.", "She tries to crawl up the slope but keeps sliding back down.", "“I want to go to Mama,” she cries."],
        ["Purva runs uphill.", "Her feet sink in.", "She can't climb higher.", "She is stuck!"],
        ["Resam and Chiya try to climb up as well.", "But they both come sliding down.", "Oh no!", "What will they do now?"],
        ["Nritya is at the top of the slope.", "She is the eldest.", "“Wait!” she yells.", "She runs into the house and brings back a long rope.", "She ties one end to a tree.", "She throws the other end to her sisters."],
        ["“Uttara,” she shouts, “Don't be scared. Hold on tight to the rope! I will pull you up.”", "Uttara grips the rope tightly.", "Nritya pulls her to the top.", "One by one, the rest of the sisters make their way up."],
        ["“Phew,” says Parvati, “We made it!”", "The seven sisters run into their house just as it starts to snow again.", "Mama pours them all hot tea from a kettle.", "What an adventure they've had today!"]],
      quiz: [
        ["Why does Mama tell the girls to come inside?", ["Dinner is ready.", "A storm is coming.", "It is time for school."], 1],
        ["Why can't the sisters get back up?", ["The snow is too slippery and deep.", "They are too tired.", "They lost their shoes."], 0],
        ["How does Nritya help her sisters?", ["She calls Mama.", "She brings a snowboard.", "She pulls them up with a rope."], 2]] },
    { id: 'float-train', dir: 'float-train', ext: 'svg', lv: 'SP2-2', lesson: 8, title: "The Floating Train", ko: "자석으로 떠서 달리는 기차 만들기", task: 'retell', credit: OWN,
      pages: [
        ["“Build something that moves!” said the science contest poster.", "Omar and Jin wanted to win.", "“Let's build a train,” said Omar. “A train that floats!”"],
        ["“Trains can't float,” said Jin.", "“Maglev trains can,” Omar said. “They use magnets instead of wheels to move along.”"],
        ["Omar held two magnets close together.", "They pushed each other away.", "“See? When the same sides meet, they push,” he said."],
        ["They put magnets along a wooden track.", "Then they put magnets under a small train.", "The same sides had to face each other. It was complicated!"],
        ["They let go of the train.", "It flipped over and stuck to the track. Clack!", "They tried again. Clack!"],
        ["“The train always slips to the side,” said Jin. “That's the problem we have to solve.”", "Then she saw a bowling game on TV.", "The walls kept the ball in the middle.", "“That's it!” she cried."],
        ["They added clear plastic walls to both sides of the track.", "They let go of the train again.", "This time, it stayed in the middle. It was floating!"],
        ["On contest day, the other machines were loud.", "Omar gave the train one soft push.", "It moved down the track without a sound."],
        ["“It doesn't touch the track,” Jin explained. “So it needs less power to keep moving.”", "They won second prize!", "“Next year,” said Omar, “let's build one we can ride!”"]],
      quiz: [
        ["What makes the train float?", ["air", "magnets", "water"], 1],
        ["What gave Jin her idea?", ["a bowling game on TV", "a book about trains", "the contest poster"], 0],
        ["What was special about their train at the contest?", ["It was the biggest machine.", "It was very loud.", "It moved without a sound."], 2]] },
    { id: 'forest', dir: 'forest', ext: 'jpg', lv: 'SP3-2', lesson: 1, title: "Welcome to the Forest", ko: "귀와 코와 손으로 만나는 숲", task: 'retell',
      credit: { by: '글: Bhavna Menon · 그림: Kavita Singh Kale', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2020/05/welcome-to-the-forest-Pratham-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 일부는 잘라 썼어요. 글을 그림 밖으로 옮기고, 그림이 거의 없는 쪽에는 옆쪽 그림을 넣었어요. 띄어쓰기와 철자도 조금 고쳤어요.' },
      pages: [
        ["Welcome to the Forest"],
        ["Tulsa wishes she could visit a forest.", "Her teacher reads stories about tigers to the class.", "She loves to hear about forests and animals."],
        ["One day, her wish comes true!", "Khare Chacha, a senior forest official, invites Tulsa and her friends to visit a forest called Kanha Tiger Reserve.", "Tulsa and her friends can't stop grinning.", "They will go to the forest for a whole day and a whole night!"],
        ["It takes four hours by bus from the school to the forest.", "As soon as Tulsa gets down from the bus, a strong hand shakes her hand and then ruffles her hair.", "“Welcome to Kanha!”", "It is Khare Chacha."],
        ["Tulsa and her friends Rani, Mithu, and Dipti stay close to one another.", "“Sniff the air. It smells of trees and leaves!” says Mithu.", "“The air is clean like it has been washed with soap!” adds Rani."],
        ["It's almost sunset now.", "Khare Chacha and other forest officials tell them about the forest they will visit tomorrow.", "They play the sounds of animals and birds for the girls to hear and recognise."],
        ["PIAON! PIAON!", "“It's a peacock!”", "OOW! OOW!", "“I know! It's a barking deer.”", "KEEE! KEE!", "“That is the sound of crickets!”"],
        ["Next day, Tulsa wakes up at five in the morning.", "Brrr!", "It's cold!", "Everyone bundles up in warm clothes.", "One by one, they get into the bus.", "“All around us there is tall grass covered in a thick blanket of fog,” Ranveer Uncle, the forest guide, tells them.", "Tulsa can feel the cold and pure air in her mouth.", "It tastes like mint leaves."],
        ["“Shhh!” Ranveer Uncle whispers.", "“There are two jackals right next to our bus.”", "Everyone listens carefully.", "They hear the rustling sound of the tall grass.", "Dried leaves crush under their feet, as the jackals run lightly into the dense forest."],
        ["Ranveer Uncle whispers again.", "“A big deer called sambar is standing on the left side of the road. The deer is brown and has big stem-like horns called antlers on its head.”", "Everyone focuses to their left.", "HAUNNNNK! HAUNNNK!", "The sambar runs off.", "“Sounds like a very big horn!” says Tulsa.", "All the girls laugh."],
        ["Soon, the air becomes even cooler.", "“We are near a river now,” Ranveer Uncle says.", "Tulsa can hear the gurgling of the water.", "So many birds are calling from the trees."],
        ["FHWEEE! FHWEEE!", "“That one is whistling!” says Rashmi.", "“Yes Rashmi, that is the call of a thrush,” says Ranveer Uncle.", "KEEECH! KEECH!", "“And that screeching you hear is the call of the jungle babbler.”"],
        ["Soft leaves fall from above.", "Baby monkeys are showering them with leaves!", "Tulsa picks up a leaf that falls on her.", "It smells fresh and pure, just like the forest."],
        ["The bus starts moving uphill.", "“Hold this creeper. See how it feels like a strong rope? The leaves are like cotton!”", "Everyone takes turns to hold the creeper.", "“This is the mahul,” says Ranveer Uncle.", "“The leaves are used to make small bowls.”"],
        ["PIAONN! PIAONN!", "“Peacock to your right!”", "Ranveer Uncle is excited."],
        ["“Is he dancing?” asks Tulsa.", "“Yes!” Uncle says.", "“His feathers are shining in the winter sun and are sparkling like gemstones.”", "“Beautiful,” says Tulsa."],
        ["By now everyone is very hungry.", "They stop at the forest camp for breakfast.", "There, Khare Chacha announces a surprise.", "“Some of our camp elephants are here. They won't mind if you touch them gently.”", "Everyone starts squealing in delight.", "Soon Tulsa is led to the elephant, Tara."],
        ["The guide places her hand on Tara's prickly stomach.", "Whoomp!", "Tulsa hears the sound of Tara's feet moving.", "Tulsa can feel the powerful muscles under her hand.", "Trumpeting softly, Tara places her trunk in Tulsa's hand, looking for food.", "Tulsa can't stop smiling, as she feels the wet trunk."],
        ["It's time to go back.", "On the way, they pass a gaur.", "“The gaur is chewing grass. The body is black but the bottoms of the legs are white. It looks like the gaur is wearing socks,” says Ranveer Uncle.", "Everyone laughs.", "Suddenly, the air is split by a call, deep and loud."],
        ["AUHN!", "The call comes again.", "“The tiger is very far,” explains Ranveer Uncle.", "“But he has probably seen you and wants you to know that.”"],
        ["Sighing with happiness, Tulsa and her friends head out of the park.", "There are so many ways to experience the forest!", "They can't wait to come back to Kanha Tiger Reserve."],
        ["This is a real story", "In January 2017, the Last Wilderness Foundation in association with the Kanha Forest Department conducted a camp for 23 visually impaired students from the Ananya Manav Sai Samiti, Jabalpur.", "The students were taken on a safari and nature trail using their fabulous sensory skills to enjoy the forest."]],
      quiz: [
        ["How do Tulsa and her friends enjoy the forest?", ["by taking many photos", "by listening, smelling, and touching", "by reading signs"], 1],
        ["What can the leaves of the mahul be used for?", ["making small bowls", "making warm clothes", "making tea"], 0],
        ["Who were the real students in this story?", ["students who wanted to be forest guides", "students who were afraid of tigers", "students who could not see well or at all"], 2]] },
    { id: 'message-dark', dir: 'message-dark', ext: 'svg', lv: 'SP3-2', lesson: 2, title: "Message in the Dark", ko: "정전된 밤, 손전등으로 나눈 이야기", task: 'retell', credit: OWN,
      pages: [
        ["Nia and Eli lived across the street from each other.", "Every night, they sent messages on their phones.", "That week, they were also learning Morse code for fun."],
        ["On Friday night, there was a big storm.", "Suddenly, every light on the street went out.", "“It's a blackout,” said Nia's dad. “The phones aren't working, either.”"],
        ["Nia looked out of her window.", "Eli's house was completely dark.", "“Is he all right?” she wondered. “His parents work late on Fridays.”"],
        ["Then she had an idea.", "She took a flashlight and her Morse code chart to the window.", "A short flash was a dot, and a long flash was a dash."],
        ["Dash, dash, dash. Dash, dot, dash.", "“O... K...” she said as she sent each letter.", "She waited, but nothing happened."],
        ["Nia sent the message again, more slowly.", "This time, she made a longer pause between the two letters.", "A small light flashed in Eli's window!"],
        ["Dot, dot, dot. Dash, dash, dash. Dot, dot, dot.", "Nia checked her chart and jumped up.", "“SOS! Dad, Eli needs help!”"],
        ["They hurried across the street with the flashlight.", "Eli was sitting near the window with his foot up.", "“I fell in the dark and hurt my ankle,” he said. “I couldn't call anyone.”"],
        ["When the lights came back on, there was ice on Eli's ankle.", "“My phone couldn't help me, but your flashlight did,” he said.", "Nia smiled and flashed one more message.", "Dash, dash, dash. Dash, dot, dash."]],
      quiz: [
        ["Why couldn't Nia call Eli?", ["Eli was sleeping.", "The phones weren't working.", "She didn't know his number."], 1],
        ["What did Nia change when she sent the message again?", ["She made a longer pause between the letters.", "She used a brighter light.", "She sent a new word."], 0],
        ["What was Nia's last message to Eli?", ["SOS", "HELP", "OK"], 2]] },
    { id: 'two-ways', dir: 'two-ways', ext: 'svg', lv: 'SP3-2', lesson: 3, title: "Two Ways to Watch", ko: "화면이 꺼지자 할머니의 라디오가 나섰어요", task: 'retell', credit: OWN,
      pages: [
        ["It was the last game of the season, and Leah's favorite team, the Hawks, was playing.", "Leah turned on the new smart screen.", "It showed the live game, the score, and player information, all at the same time."],
        ["“I don't need all that,” said Grandma.", "She settled into her chair with her old radio in her lap.", "“The radio tells me everything.”"],
        ["“But you can't see anything, Grandma!” said Leah.", "“Actually, I can,” said Grandma. “I can see the whole game in my head.”"],
        ["It was the last inning, and the score was 3 to 3.", "The Hawks' best player picked up his bat.", "Then, without warning, the screen went black."],
        ["“No! Not now!” Leah shouted.", "She checked the keyboard, and then she checked the screen.", "A small message said, “Updating. Please wait 20 minutes.”"],
        ["Grandma turned up the radio.", "“Here comes the ball,” said the man on the radio. “It's a long, high hit!”", "Leah stood by Grandma's chair and listened."],
        ["She heard the crack of the bat and the shouts of the crowd.", "In her head, a white ball flew over a green field.", "“It's going... it's going... it's GONE! The Hawks win!”"],
        ["Leah and Grandma jumped up and hugged.", "“That was awesome!” Leah said. “I really saw it!”", "“I told you,” said Grandma."],
        ["For the next game, they had a new plan.", "Leah watched the screen with the sound off, and Grandma's radio told the story.", "“Two ways to watch,” said Grandma, “and one good team.”"]],
      quiz: [
        ["Why did the screen go black?", ["Grandma turned it off.", "It was updating.", "Leah dropped the keyboard."], 1],
        ["How did Leah follow the end of the game?", ["She listened to the radio.", "She went to the stadium.", "She called a friend."], 0],
        ["What did they do for the next game?", ["They bought a new radio.", "They watched it without any sound.", "They used the screen and the radio together."], 2]] },
    { id: 'bee-detective', dir: 'bee-detective', ext: 'svg', lv: 'SP3-2', lesson: 4, title: "The Bee Detective", ko: "벌을 따라가 꿀맛의 비밀을 찾아요", task: 'retell', credit: OWN,
      pages: [
        ["Every summer, Hugo's aunt Rosa sold honey from her beehives.", "It always tasted light and sweet.", "But this year, one hive made something different."],
        ["“Taste this,” said Aunt Rosa.", "The honey was dark brown, and it had a strong taste.", "“What happened?” asked Hugo. “Is something wrong with the bees?”"],
        ["“The bees look healthy,” said Aunt Rosa. “I can't explain it.”", "Hugo put on his hat and took out his notebook.", "“I'll find out,” he said. “I'm a bee detective.”"],
        ["First, he watched the hive from a safe place.", "A single bee returned with food and moved around the hive.", "Soon, several other bees flew out, and they all went the same way."],
        ["Hugo followed them past the barn.", "He followed them past the pink clover, too.", "“That's interesting,” he said. “They didn't stop at the clover!”"],
        ["Each time he lost the bees, he stood still and waited for the next one.", "He marked every place on his map.", "Slowly, the dots became a line."],
        ["The line led him over a hill.", "On the other side was a field full of small white flowers.", "Hundreds of bees were collecting nectar there."],
        ["“That's buckwheat,” said a farmer. “I planted it for the first time this year.”", "“So that's the answer!” said Hugo.", "“Different flowers make different honey!”"],
        ["Aunt Rosa made a new label for the dark honey.", "It said, “Detective Honey, from the white flowers over the hill.”", "It was sold out in one week."]],
      quiz: [
        ["What was different about the new honey?", ["It was light and sweet.", "It was dark and strong.", "It had no taste."], 1],
        ["How did Hugo find the field?", ["He followed the bees and marked a map.", "He asked Aunt Rosa.", "He followed the farmer."], 0],
        ["Why did the honey taste different?", ["The bees were sick.", "The hive was too old.", "The bees visited a new kind of flower."], 2]] },
    { id: 'moon-red', dir: 'moon-red', ext: 'svg', lv: 'SP3-2', lesson: 5, title: "The Night the Moon Turned Red", ko: "캠핑하던 밤, 달이 붉게 변했어요", task: 'retell', credit: OWN,
      pages: [
        ["Zoe's family was camping by a lake.", "There were no city lights, and the full moon was very bright.", "Zoe could even see her own shadow on the grass."],
        ["“I'm going to stay up and watch the moon,” Zoe told her little brother, Finn.", "They sat down on a blanket and stared at the sky."],
        ["After a while, Finn grabbed her arm.", "“Something is eating the moon!” he said.", "Zoe looked carefully. One side of the moon was dark."],
        ["Slowly, the dark part grew.", "The bright part shrank until it was very thin.", "“It's going to disappear,” Finn whispered. “Do something!”"],
        ["But the moon did not disappear.", "It turned dark red, like an old penny.", "Finn hid under the blanket. “Now it's angry!”"],
        ["Zoe ran to the tent. “Mom! The moon is red!”", "Mom came out and laughed.", "“We're so lucky! This is a lunar eclipse.”"],
        ["Mom used a flashlight, an orange, and a grape.", "“The flashlight is the sun, the orange is Earth, and the grape is the moon,” she explained.", "“When Earth is right between the other two, its shadow covers the moon.”"],
        ["“But why is it red?” Zoe asked.", "“A little sunlight still bends around Earth through the air,” said Mom.", "“It is the red light of all the sunrises and sunsets in the world.”"],
        ["Finn came out from under the blanket.", "They watched until a bright white edge returned.", "“Good night, moon,” said Finn. “I knew you weren't angry.”"]],
      quiz: [
        ["Why did Finn hide under the blanket?", ["He was cold.", "He thought the moon was angry.", "He wanted to sleep."], 1],
        ["What covers the moon during a lunar eclipse?", ["Earth's shadow", "a dark cloud", "the sun"], 0],
        ["Why does the moon look red?", ["It becomes very hot.", "City lights shine on it.", "Sunlight bends around Earth through the air."], 2]] },
    { id: 'eye-can-see', dir: 'eye-can-see', ext: 'jpg', lv: 'SP3-2', lesson: 6, title: "Eye Can See", ko: "작은 것도 먼 것도 보여 주는 렌즈", task: 'retell',
      credit: { by: '글: Meethil Momaya · 그림: Ankita Thakur', pub: '© Pratham Books, 2018 · StoryWeaver', src: FKB + '2021/03/eye-can-see-pratham-FKB.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고 일부는 잘라 썼어요. 글을 그림 밖으로 옮기고, 그림이 거의 없는 쪽에는 옆쪽 그림을 넣었어요. 띄어쓰기와 철자도 조금 고쳤어요.' },
      pages: [
        ["Eye Can See"],
        ["School is closed for summer.", "Every day Chanda, Tinku and Motu have a new plan up their sleeves.", "Some days they trek to the nearby hill.", "On other days, they play hide-and-seek in the caves behind the house.", "They plan to go stargazing tonight."],
        ["But right now, they are off to Chanda's Ma and Baba's laboratory.", "Chanda's parents are agricultural scientists.", "Sharma Kaka, who is also a scientist at the laboratory, lets them in."],
        ["“Motu, please be as quiet as a mouse,” says Chanda.", "Tinku looks around—huge books, rice saplings, laboratory equipment."],
        ["Chanda spots a magnifying glass and hands it to Tinku.", "He peers into it and his eyes become BIG.", "“Ooooh, how does Motu's nose look five times its actual size?” asks Tinku.", "“A magnifying glass has a powerful lens that makes small objects look bigger, and helps us see them clearly,” says Chanda."],
        ["“Does that mean the magnifying glass can help me look at all kinds of small things? Like ants and sugar and even those germs Ma says live in my teeth,” says Tinku.", "“You can definitely see ants and sugar and all the jeera golis you drop while eating them. But to see germs, you need an even more powerful instrument called a microscope,” says Chanda."],
        ["“Micro means very small. Does it make small things look very big?” asks Tinku.", "“Yes, Ma works on the microscope all the time. Come, let me show you.”"],
        ["Tinku is fascinated with how the microscope looks.", "The magnifying glass has just one lens; the microscope uses a combination of lenses to make things look really large.", "“We can see what our hair is made of, what leaves are made of and even what makes up our blood! When we give our blood sample for testing at the laboratory, the pathologist looks through the microscope and tells us which bacteria or virus is making us sick,” says Chanda."],
        ["“Didi, when I want something small to look bigger, I can use a magnifying glass. When I want something even smaller to look bigger, I can use a microscope,” says Tinku.", "“But what can I use when I want to see something that is far away and looks tiny?”", "“You can use a pair of binoculars or you can use a telescope,” says Chanda."],
        ["“Doesn't Salim Mamu use binoculars when he goes to watch birds?” asks Tinku.", "“Yes, he uses binoculars. He doesn't want to disturb the birds by going too close to them! I have Baba's old pair of binoculars, let's see what it can do.”"],
        ["“All I see is blue!” says Tinku.", "Chanda laughs.", "“You are looking at the sky! Little by little, bring your hands down. Sloooowly.”"],
        ["“I can see a bird pecking at something! But if I move my hand even a little, it goes away.”", "“That is because its lenses are very powerful. Even a slight movement of your hands will completely change the view from your binoculars,” says Chanda."],
        ["That night, Chanda and Tinku return to the laboratory to go stargazing.", "“The scientists have arranged for a telescope from the nearby planetarium. I will show it to you,” she tells Tinku."],
        ["Standing on the terrace, his eyes fixed to the telescope, Tinku says, “Saturn looks just like the drawings in our school books. We can't see it like this without a powerful telescope.”"],
        ["“Some telescopes are as large as huge houses and are powerful enough to show us galaxies far away,” says Chanda.", "Tinku gazes at the star-burst sky and asks, “Didi, do you think that people from other planets are looking at us through their telescopes too?”", "Chanda grabs the telescope and searches for aliens."]],
      quiz: [
        ["What do you need to see germs?", ["a magnifying glass", "a microscope", "binoculars"], 1],
        ["Why does Salim Mamu use binoculars?", ["He doesn't want to disturb the birds.", "He can't find his glasses.", "He wants to see Saturn."], 0],
        ["What do Chanda and Tinku use to look at Saturn?", ["a microscope", "Baba's old binoculars", "a telescope"], 2]] },
    { id: 'pine-howl', dir: 'pine-howl', ext: 'svg', lv: 'SP3-2', lesson: 7, title: "The Howl on Pine Hill", ko: "늑대 달이 뜬 밤, 울음소리의 정체", task: 'retell', credit: OWN,
      pages: [
        ["It was the first week of January.", "Owen and his cousin Tess were staying at Grandpa's cabin on Pine Hill.", "Snow covered everything, and a big full moon was in the sky.", "“That's the Wolf Moon,” said Grandpa."],
        ["“Why is it called that?” asked Tess.", "“Long ago, people heard wolves howling in January,” he said.", "“But don't worry. There are no wolves here now.”"],
        ["That night, the wind grew stronger.", "Then they heard it. Aaaa-ooooo!", "Owen froze. “Grandpa said there were no wolves!”"],
        ["The howl came again, louder this time.", "Tess pulled the blanket over her head.", "“It's right outside the front door!” she whispered."],
        ["Owen was frightened, but he listened carefully.", "“Wait,” he said. “It only howls when the wind blows.”", "They listened together. When there was no wind, there was no howl."],
        ["They woke up Grandpa and went out with a flashlight.", "The snow around the cabin was smooth and white.", "“A wolf would leave footprints,” said Tess. “But there aren't any!”"],
        ["Aaaa-ooooo!", "Owen pointed the light at the fence.", "An old metal pipe was sticking out of the snow.", "The wind was blowing across the top of it."],
        ["Tess put her hat over the pipe, and the howl stopped.", "She took the hat away, and the howl came back.", "Grandpa laughed. “It's like blowing across the top of a bottle!”"],
        ["“Should we take the pipe away?” asked Grandpa.", "“No,” said Owen. “It's the only wolf on Pine Hill.”", "Under the Wolf Moon, the pipe howled all night, and everyone slept well."]],
      quiz: [
        ["When did the howl happen?", ["when the moon came out", "when the wind blew", "when the front door opened"], 1],
        ["Why did Tess think it was not a wolf?", ["There were no footprints in the snow.", "She saw a dog.", "Grandpa was howling."], 0],
        ["What made the sound?", ["a wolf behind the fence", "Grandpa's bottle", "an old metal pipe"], 2]] },
    { id: 'sister-sun', dir: 'sister-sun', ext: 'jpg', lv: 'SP3-2', lesson: 8, title: "Sister, Sister, Where Does the Sun Go at Night?", ko: "밤이 되면 해는 어디로 갈까요?", task: 'retell',
      credit: { by: '글: Roopa Pai · 그림: Greystroke', pub: '© Pratham Books, 2005 · StoryWeaver', src: FKB + '2019/12/FKB-Stories-sister-sister-where-does-the-sun-go-at-night-storybook.pdf', lic: 'CC BY 4.0', chg: '바꾼 점: 그림 크기를 줄이고, 글을 그림 밖으로 옮겼어요. 잘못된 철자 하나를 고쳤어요.' },
      pages: [
        ["Sister, Sister, Where Does the Sun Go at Night?"],
        ["Sister, sister, I wonder...", "What do you wonder, little brother,\nWhat do you wonder?", "I wonder, I wonder,\nWhere the sun goes at night.", "Where do you think, little brother,\nWhere do you think?", "I think, I think...", "Tell me, little brother,\nWhat do you think?"],
        ["I think\nThat maybe, a demon.", "The terrible black demon\nOf Darkness\nEats up the sun each night\nFor dinner.", "See how the blue sky, at sunset,\nIs stained red with his blood?"],
        ["But the sun\nThe glorious brave shining golden sun\nHe fights the Darkness demon\nAll night, every night\nAnd by morning,\nHe's whole again and back to rule.", "That's where I think the sun goes at night.", "Into the mouth of a monster\nAfter a terrible fight.", "I'm clever, aren't I, sister?"],
        ["Oh yes you are, little brother, oh yes you are\nAnd maybe you are right, too...", "But in the books that I have read\nThat is not what they said.", "Then what did they say, sister,\nWhat did they say?", "What do you think, little brother,\nWhat do you think?", "I think, I think...", "Tell me, little brother, what do you think?"],
        ["I think\nThat maybe, while it is night\nHere on earth,\nIt is a glorious day in\nThe ocean's darkest depths.", "And the mermaids come dancing out\nOf their undersea caves\nTo frolic with the sharks."],
        ["We have seen it ourselves\nWhen we went to Mumbai last summer.", "Remember\nHow the sun lets go of the sky\nEach evening at dusk\nAnd slides soundlessly into the sea?", "That's where I think the sun goes at night\nTo flood the underwater\nWith golden light.", "I'm clever, aren't I sister?"],
        ["Of course you are, little brother,\nOf course you are\nAnd maybe you are right, too...", "But in the books that I have read\nThat is not what they said.", "Then what did they say, sister,\nWhat did they say?", "What do you think, little brother,\nWhat do you think?"],
        ["I think, I think...", "Tell me, little brother, what do you think?", "I think\nThat maybe there is no mystery.", "That maybe the sun is just like Father.", "He goes home tired each night\nAfter a long day\nAt work."],
        ["And his wife, like Mother,\nFusses over him, shushes the kids,\nCovers him with a night-dark\nblanket of stars,\nAnd hopes his snoring\nwill not keep her awake all night."],
        ["And every morning, the sun\nShrugs off his star-blanket,\nPaints the dawn sky red with his sleepy eyes\nAnd gets back to work.", "That's where I think the sun goes at night.", "Home to bed until it is light.", "I'm clever, aren't I, sister?"],
        ["I know you are, little brother, I know you are,\nAnd maybe you're right, too...", "But in the books that I have read\nThat is not what they said.", "Then what did they say, sister,\nWhat did they say?", "Come here, little brother,\nI'll tell you what they said.", "They said, they said...", "Tell me, sister, what did they say?"],
        ["They said\nThat the earth is like a ball\nThat the ball goes around the sun\nSpinning like the red top\nMother got you from the Saturday market,\nBut slower."],
        ["And they said\nEvery spin of the earth\nIs as long as a day\nAnd a night.", "I asked about the sun, sister,\nI asked about the sun.", "I am coming to that, little brother,\nBe patient now."],
        ["They said\nWhen our part of the earth\nThe half where we live\nIs turned towards the sun\nWe have day.", "And when the other half\nIs turned towards the sun\nAnd ours\nIs turned away\nWe have night."],
        ["They said\nThat's where the sun goes at night\nTo bathe the other half in glorious light.", "Can it be true, sister, can it be true?", "I can't say, little brother, I can't say.", "But in all the books that I have read\nThat is what they said."]],
      quiz: [
        ["What is the brother's first idea?", ["The sun goes home to sleep.", "A demon eats the sun.", "The sun falls into a river."], 1],
        ["In his third idea, who is the sun like?", ["Father", "Mother", "a teacher"], 0],
        ["According to the books, why do we have night?", ["The sun gets tired.", "The moon covers the sun.", "Our part of the earth turns away from the sun."], 2]] }];

  /* April 전자책: 레슨 1~8 순서로 [제목, 소개]. 책 안에 녹음 음성, 단어, 문법, 퀴즈, 게임이 들어 있어요 */
  /* EB 시작 */
  const EB = {
    'SD1-1': [
      ["Soccer or Basketball?", "Three votes and three votes. Uh-oh! What can the class do?"],
      ["Where Is Number Twelve?", "The blue team has only eleven players. Who is missing?"],
      ["The Ball Is Stuck!", "The basket is so high. Who can get the ball down?"],
      ["Mr. Bear and the Smart Board", "The new board is smart. But chalk isn’t the answer!"],
      ["Shh! Bean Is Napping", "Ruby wants to play. But her puppy is always asleep!"],
      ["Three Brown Puppies", "Max has a big job today. And it is a very muddy job!"],
      ["Pogo’s Secret Box", "Today was Pet Day. But what was in the box?"],
      ["Stop, Bean! Not That!", "A party is full of yummy food. Is it safe for a puppy?"]],
    'SD1-2': [
      ["The Rain Band", "Six friends. No plan. Then it starts to rain!"],
      ["Who Is Singing?", "“La, la, la!” Max hears a song. Who can it be?"],
      ["The Penguin Spin", "Pogo can’t dance. Or can he?"],
      ["Hic! at the Concert", "Finn is a loud fan. Can he listen quietly?"],
      ["The Empty Store", "Ruby’s street has almost everything. What is missing?"],
      ["Hello, Up There!", "Dot says hello to everyone. Why doesn’t George say hello back?"],
      ["Where Is the Picnic?", "Finn’s map has one road and one big X. Uh-oh!"],
      ["Coco’s Magic Class", "The hat is empty. Will the trick ever work?"]],
    'SD1-3': [
      ["Pogo Is the Teacher", "New town. New school. But why is the classroom so strange?"],
      ["A Letter for Tom", "You are invited! But wait … what is for dinner?"],
      ["The Biggest Picture Frame", "Ten little brothers, five dollars, and one very big idea!"],
      ["Bump! on Christmas Night", "Who is in the living room? One visitor … or two?"],
      ["Winter for Bruno", "Bears sleep all winter. How can Bruno see the snow?"],
      ["Who Ripped the Report?", "Follow the little strings and find out!"],
      ["The Doctor and the Apples", "An apple a day keeps the doctor away. But is it true?"],
      ["Twig’s Big Dream", "A very small tree wants to touch the sky."]],
    'SD2-1': [
      ["Uncle Gus Comes to the City", "A farmer in the big city? Where is his garden?"],
      ["Bo and the Little Yellow Weed", "Dig, dig, dig! But wait. Is this weed… pretty?"],
      ["Don’t Eat the Worms!", "Dirt, seeds, and worms. Is this list… lunch?"],
      ["Max’s Desk Is a Tree", "A school with no walls, no bells, and one hungry goat!"],
      ["Coco Meets a Pharaoh", "Coco falls asleep on a book. She wakes up in Egypt!"],
      ["The Tower That Kept Falling", "One, two, three… crash! What keeps the blocks in place?"],
      ["Tia, the Four-Sided Die", "She is pointy. She is small. Is she a real die?"],
      ["Pogo’s Pyramid Box", "Cut, fold, tape! But why don’t the edges touch?"]],
    'SD2-2': [
      ["The Box Under the Oak Tree", "“Come with me,” says Grandpa. What is hiding under the old tree?"],
      ["The Sleepy Tulip", "A million tulips are open. One little tulip is not. Why?"],
      ["Dusty’s Long Trip", "A little piece of dust wants to see his cousin. But the city turns yellow!"],
      ["Coco’s Birthday Cake", "Coco wants a strawberry cake in the fall. Uh-oh!"],
      ["Pogo and the Red Kite", "Pogo can’t fly. But maybe his kite can!"],
      ["The Little Red Square", "Little Red is flat and quiet. But he wants to move!"],
      ["Bo’s Big Breath", "Bo blows and blows. “Pffft!” says the trombone."],
      ["Light for Dot’s Island", "The island is dark at night. Can the wind help?"]],
    'SD2-3': [
      ["Where Are the Fireflies?", "The big tank is bright, but nobody comes out. Why?"],
      ["Coco’s Midnight Phone Call", "It is ten in the morning. So why is Coco in bed?"],
      ["The Ghost Who Loved the Dark", "Click! The TV goes off. Click! The light goes off. Who is there?"],
      ["When Does the Sun Go to Bed?", "It is midnight, but Finn needs his sunglasses!"],
      ["Mr. Bear and the Garbage Can Band", "The stage is empty. Then… tap, tap, boom!"],
      ["Who Is Copying Max?", "“Hello!” says Max. “Hello! Hello!” says… who?"],
      ["Homey, the Smart Home", "“Turn on the TV, please. Ah-choo!” Uh-oh, Homey is confused."],
      ["The Monster in the Tent", "“Grrr! Grrr!” What is that sound?"]],
    'SP1-1': [
      ["The Walking Trash", "Something big and smelly is on the beach!"],
      ["Walter’s Long Song", "A little dolphin. A giant whale. One great game."],
      ["Grandpa Wants to Surf", "Everyone says no. Ruby has a plan."],
      ["Otto Asks the Questions", "Eight arms. Eight pens. One very big interview."],
      ["The Bowl Under the Sink", "It is old. It is heavy. What is it for?"],
      ["Who Is in the Stone?", "Tap, tap, tap! Someone is coming out."],
      ["Ugg’s Strange Dream", "A Stone Age bear wakes up in the wrong place!"],
      ["Two Little Stones", "One mountain. One river. A million-year trip!"]],
    'SP1-2': [
      ["The Extra-Long Scarf", "One giraffe. One cold neck. One smart idea."],
      ["The Case of the Missing Money", "Ten dollars are gone. Who took them?"],
      ["Eight Weeks to the Sky", "Pogo is a penguin with a very big dream."],
      ["Ruby’s Tiny Hat Shop", "The shop is small. The idea is big!"],
      ["Who Ate the Sun?", "It is eleven in the morning. Why is it dark?"],
      ["The Sunshine Ice Cream Truck", "Puff, puff! This truck needs a bright idea."],
      ["The Firefly Moon", "Boom! The lights are out, and the show is tonight."],
      ["The Old Lamp’s Story", "One street. Many nights. One old lamp remembers."]],
    'SP1-3': [
      ["Pizza to the Space Station", "One hot pizza. One very long trip."],
      ["The Heavy Suitcase", "Ruby is going to Mars. What is in her suitcase?"],
      ["Thirty-Three Birthday Cakes", "Finn wants another birthday. Where can he get one?"],
      ["Crash! How the Moon Was Made", "One big question. One big cake. One big crash!"],
      ["The Loudest Alarm Clock", "The power is out. Who will wake up the town?"],
      ["Ellie Lights the River", "Everyone hides from Ellie. Then one night, they need her."],
      ["Max Ate My Battery", "It is the night before the science fair. Max is hungry."],
      ["Gigi’s Zappy Sweater", "Gigi loves her new sweater. Her friends do not!"]],
    'SP2-1': [
      ["The Purple Carrots", "Something is wrong with Mr. Bear’s garden. Can Coco solve the case?"],
      ["Plant Soup", "It smells horrible. Who wants to eat it?"],
      ["Finn the Fossil", "Finn wants to be famous. He just needs ten million years."],
      ["The Dinosaur with a Hat", "It’s tiny. It wears a hat. And it plays the drum?"],
      ["The Rain in Pogo’s Cup", "The numbers say sun. So why is the cup so full?"],
      ["The Quiet Lake", "Where did all the fish go? Look up at the sky."],
      ["The Ghost in the Kitchen", "Drip. Drip. Drip. Something is crying in the dark!"],
      ["Mr. Bear’s Rain Dance", "The town needs rain. Can a dance bring it?"]],
    'SP2-2': [
      ["The Dino Sticker Rush", "Everyone wants dino stickers. Can Max keep them in stock?"],
      ["The $3 Market", "One price for everything. What could go wrong?"],
      ["Pogo’s Strange Smoothie", "Seaweed? Onion? Will anyone take a second sip?"],
      ["The Robot Nobody Wanted", "It is old and broken. But wait until you press the red button!"],
      ["The Last Racer", "Clack! Clack! Finn’s bike won’t move. Who will stop to help?"],
      ["Taxi Driver Pogo", "Ten umbrellas in a taxi? What a silly rule!"],
      ["The Lost Snowplow", "So much snow, and no snowplow. Only Biscuit knows where it is!"],
      ["Gigi and the Quiet Train", "Chugga-chugga! Toot! Can two magnets help Gigi sleep?"]],
    'SP2-3': [
      ["Molly Leads the Way", "The station is full of fog. Who can find the way out?"],
      ["Finn’s Bright Idea", "A beak, a fish, and two glowing eyes. Which one will help Finn?"],
      ["Square Wheels", "Bump! Bump! Bump! What is wrong with this cart?"],
      ["Max’s Banana Toothpaste", "It tastes like dinner! But is it good for your teeth?"],
      ["The Duck in the Sky", "A singing king, an angry god, and one brave little duck."],
      ["Looking for Stars", "City, lake, forest, field. Where are all the stars?"],
      ["Pogo’s Giant Bag", "Pogo packed everything. But what is moving inside?"],
      ["Follow That Star!", "The friends are lost in the dark. Which star should they follow?"]],
    'SP3-1': [
      ["Captain Goldie", "The lake is full of fog, and the smallest passenger can see the way."],
      ["Coach Max and the Droopy Bean", "Can a plant stand up if a coach blows a whistle?"],
      ["The Penguin Who Couldn’t Sink", "Pogo is the best diver in the class. So why can’t he dive today?"],
      ["Drip’s Big Ride", "A tiny drop of water goes on a trip inside Max."],
      ["Kit and Grandpa’s Soup", "A smart kitchen can cook anything. Well, almost anything."],
      ["A Snowman in July", "Can very tiny things keep a snowman cold all summer?"],
      ["Beep and the Old Abacus", "The lights go out, and the fastest robot in the lab cannot count."],
      ["Boing! The Super Shoes", "Max’s new shoes are fast. Too bad they don’t know how to stop!"]],
    'SP3-2': [
      ["Dinner in the Dark", "The lights go out. The guests are hungry. Who can save dinner?"],
      ["The Light Across the River", "The phones are dead. A light is flashing. What does it say?"],
      ["Grandma’s Old Radio", "A hall full of new machines, and one old radio. Which one will save the day?"],
      ["Follow That Bee!", "One small bee finds a big secret. How will she tell her friends?"],
      ["Who Took the Moon?", "Max is painting the moon, but the moon will not sit still!"],
      ["The Moon Club", "Three friends. Three ways to see the moon. Which one is the best?"],
      ["The Shadow at the Cabin", "A full moon. A dark cabin. Who is scratching at the door?"],
      ["The Dragon Who Ate the Sun", "It is only a play, until the dragon really swallows the sun!"]],
    'SP3-3': [
      ["The Key in the Pond", "The treasure chest is locked, and the iron key is gone!"],
      ["The Fridge Mystery", "The electricity bill is going up. Are the magnets doing it?"],
      ["The Compass That Lied", "Fog on the hill, three trails, and a very strange compass"],
      ["Penny Knows the Way", "How does a small gray pigeon always find her way home?"],
      ["The Girl in the Field", "Everyone looks at the kings. Coco sees somebody else."],
      ["The Sweet Mistake", "Flour, water, salt. What could go wrong?"],
      ["A Funeral for a Toaster", "It made white toast every day, until one smoky morning."],
      ["The Last Straw", "What can you do with a whole mountain of straw?"]] };
  /* EB 끝 */
  const EBOOKS = Object.entries(EB).flatMap(([lv, L]) => L.map(([title, sub], i) => {
    const dir = `ebooks/${lv.toLowerCase().replace('-', '-b')}-l${i + 1}`;
    return { eb: true, id: `eb-${lv}-${i + 1}`, lv, lesson: i + 1, title, sub, url: `${dir}/index.html`, cover: `${dir}/cover.webp` };
  }));
  const ebooks = (lv, lesson) => EBOOKS.filter(b => b.lv === lv && b.lesson === lesson);

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => BOOKS.find(b => b.id === id) || EBOOKS.find(b => b.id === id);
  const img = (b, i) => `books/${b.dir}/${i + 1}.${b.ext}`;
  const words = b => b.pages.flat().join(' ').split(/\s+/).length;
  const STEPS = [['First', '처음에 무슨 일이 있었나요?'], ['Next', '그다음에는요?'], ['Then', '그러고 나서 어떻게 됐나요?'], ['Finally', '마지막에는 어떻게 끝났나요?']];

  /* 기록: 이 기기에만 남겨요 (읽음, 퀴즈 처음 결과, 녹음 보냄, 줄거리 메모) */
  const lsk = sid => 'ds-books' + (sid ? ':' + sid : '');
  const recs = sid => { try { return JSON.parse(localStorage.getItem(lsk(sid)) || '{}') || {} } catch (e) { return {} } };
  const mark = (sid, id, v) => { try { const r = recs(sid); r[id] = { ...r[id], ...v }; localStorage.setItem(lsk(sid), JSON.stringify(r)) } catch (e) { } };

  /* 미리보기처럼 학생 화면의 say가 없을 때 쓰는 자동 음성 */
  const TTS = {
    say(t, rate, end) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = rate || .9; if (end) u.onend = end; speechSynthesis.speak(u) } catch (e) { } },
    hush() { try { speechSynthesis.cancel() } catch (e) { } } };

  const css = `.dsb{position:fixed;inset:0;z-index:20;background:var(--bg,#fff9ef);overflow-y:auto;overscroll-behavior:contain}
.dsb .w{max-width:860px;margin:0 auto;padding:12px 16px 32px}
.dsb .hd{display:flex;align-items:center;gap:12px;margin-bottom:10px}.dsb .hd b{flex:1;font:400 20px/1.2 Jua,sans-serif;overflow-wrap:anywhere}
.dsb .x{width:48px;height:48px;border-radius:16px;background:var(--card);border:2px solid var(--line);font-size:22px;flex:none}
.dsb .pg{font-size:15px;color:var(--sub);white-space:nowrap}
.dsb .im{display:block;width:100%;max-height:52vh;object-fit:contain;border-radius:20px}
.dsb .tx{margin:12px 0 0}.dsb .sn{display:block;width:100%;text-align:left;border-radius:12px;padding:6px 10px;font-size:clamp(20px,2.8vw,25px);line-height:1.45;white-space:pre-line}
.dsb .sn:hover,.dsb .sn.hl{background:#ffc83d55}
.dsb .nav{display:flex;gap:10px;align-items:center;margin-top:14px}.dsb .nav .main,.dsb .nav .ghost{margin:0;flex:1}.dsb .nav .speak{margin:0;flex:none}
.dsb .main:disabled{opacity:.4}
.dsb .th{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px;margin-top:12px}.dsb .th button{border:3px solid var(--line);border-radius:16px;overflow:hidden;padding:0;background:var(--card);font-size:14px}.dsb .th img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}.dsb .th [aria-pressed=true]{border-color:var(--sun);background:#ffc83d55}
.dsb .st4{display:grid;gap:10px;margin-top:12px}.dsb .st4 div{border:2px solid var(--line);border-radius:16px;background:var(--card);padding:10px 14px}.dsb .st4 b{font:400 22px Jua,sans-serif;margin-right:8px}.dsb .st4 textarea{display:block;width:100%;margin-top:6px;border:2px solid var(--line);border-radius:12px;background:var(--bg,#fff9ef);color:inherit;padding:8px 12px;font:inherit;font-size:18px;line-height:1.4;min-height:46px;resize:none;field-sizing:content;max-height:120px}.dsb .st4 textarea[readonly]{border-style:dashed}
.dsb .cr{font-size:13px;color:var(--sub);margin-top:18px;border-top:2px solid var(--line);padding-top:12px;overflow-wrap:anywhere}.dsb .cr a{color:inherit}
.dsbe{display:flex;flex-direction:column;overflow:hidden}.dsbe .hd{margin:0;padding:6px 12px}.dsbe .x{width:44px;height:44px}.dsbe iframe{flex:1;width:100%;border:0;min-height:0;background:#fff}.dsbe .ld{text-align:center;padding:24px;color:var(--sub)}
.bkcard{display:flex;gap:16px;align-items:center;width:100%;text-align:left;background:var(--card);border:2px solid var(--line);border-radius:var(--r);padding:14px;box-shadow:var(--shadow);margin-bottom:12px}
.bkcard img{width:132px;aspect-ratio:4/3;object-fit:cover;border-radius:14px;flex:none}.bkcard b{display:block;font:400 21px/1.2 Jua,sans-serif}.bkcard small{color:var(--sub);font-size:14px;display:block;margin-top:2px}.bkcard .go{color:var(--brand);font-weight:700;font-size:15px;margin-top:6px;display:block}
@media(max-width:480px){.bkcard img{width:104px}.dsb .nav{flex-wrap:wrap}.dsb .nav .speak{order:-1;width:100%;justify-content:center}}`;
  const addCss = () => { if (document.getElementById('dsb-css')) return; const s = document.createElement('style'); s.id = 'dsb-css'; s.textContent = css; document.head.appendChild(s) };

  const isRead = (id, sid) => !!(recs(sid)[id] || {}).read;
  function cardOf(b, sid) {
    const r = recs(sid)[b.id] || {};
    if (b.eb) return `<button class="bkcard" data-book="${b.id}"><img src="${b.cover}" alt="" loading="lazy"><span><b>${esc(b.title)}</b><small>${esc(b.sub)}</small><span class="go">${r.read ? '✓ 다 읽었어요 · 다시 읽기' : '읽기 시작'}</span></span></button>`;
    const st = r.sent ? '✓ 다 했어요 · 다시 읽기' : r.quiz ? `퀴즈 ${r.quiz[0]}/${r.quiz[1]} · 녹음이 남았어요` : r.read ? '다 읽었어요 · 퀴즈가 남았어요' : '읽기 시작';
    return `<button class="bkcard" data-book="${b.id}"><img src="${img(b, 0)}" alt="" loading="lazy"><span><b>${esc(b.title)}</b><small>${esc(b.ko)}</small><small>${b.pages.length}쪽 · ${words(b)}단어</small><span class="go">${st}</span></span></button>`;
  }
  let V = null;
  const TT = () => V.ctx.say ? V.ctx : TTS;
  const hush = () => { V && V.run++; try { TT().hush() } catch (e) { } };
  function open(id, ctx) {
    const b = byId(id); if (!b) return;
    if (b.eb) return openE(b, ctx || {});
    close(true); addCss();
    const el = document.createElement('div'); el.className = 'dsb'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', b.title);
    V = { b, ctx: ctx || {}, el, step: 'read', p: 0, run: 0, q: 0, pick: null, ok: 0, rec: null, page: null, last: document.activeElement };
    V.sid = V.ctx.me ? V.ctx.me.sid : '';
    V.note = [...((recs(V.sid)[id] || {}).note || [])];
    /* 학생 화면의 전역 클릭·키 처리와 섞이지 않게 여기서 멈춰요 */
    for (const t of ['click', 'keydown', 'input', 'change', 'submit']) el.addEventListener(t, e => { e.stopPropagation(); if (t === 'click') onClick(e); if (t === 'change') onFile(e); if (t === 'input') onNote(e) });
    document.addEventListener('keydown', onKey);
    let x0 = null; el.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null }, { passive: true });
    el.addEventListener('touchend', e => { if (!x0 || !V || V.step !== 'read') return; const t = e.changedTouches[0], dx = t.clientX - x0[0], dy = t.clientY - x0[1]; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) turn(dx < 0 ? 1 : -1) });
    document.body.appendChild(el); V.ov = document.body.style.overflow; document.body.style.overflow = 'hidden';
    draw();
  }
  /* April 전자책은 책 파일을 그대로 전체 화면에 띄워요. 책 안의 코드는 앱의 로그인이나 저장 내용에 닿지 못하게 따로 가둬요(sandbox) */
  let E = null;
  function openE(b, ctx) {
    close(true); closeE(true); addCss(); const sid = ctx.me ? ctx.me.sid : '';
    const el = document.createElement('div'); el.className = 'dsb dsbe'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', b.title);
    el.innerHTML = `<div class="hd"><button class="x" aria-label="닫기">✕</button><b>${esc(b.title)}</b></div><p class="ld">책을 여는 중이에요…</p><iframe src="${b.url}" title="${esc(b.title)}" sandbox="allow-scripts" allow="autoplay"></iframe>`;
    const f = el.querySelector('iframe'); f.onload = () => { const p = el.querySelector('.ld'); p && p.remove(); f.focus() };
    el.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.x')) closeE() });
    const msg = e => { if (e.source !== f.contentWindow || !e.data) return; if (e.data.dsbook === 'read') mark(sid, b.id, { read: 1 }); if (e.data.dsbook === 'close') closeE() };
    const key = e => { e.stopPropagation(); if (e.key === 'Escape') closeE() };
    addEventListener('message', msg); document.addEventListener('keydown', key, true);
    E = { el, ctx, msg, key, ov: document.body.style.overflow, last: document.activeElement };
    document.body.appendChild(el); document.body.style.overflow = 'hidden'; el.querySelector('.x').focus();
  }
  function closeE(quiet) {
    if (!E) return; const v = E; E = null;
    removeEventListener('message', v.msg); document.removeEventListener('keydown', v.key, true); document.body.style.overflow = v.ov || ''; v.el.remove();
    if (!quiet) { v.ctx.onClose && v.ctx.onClose(); try { v.last && v.last.isConnected && v.last.focus() } catch (e) { } }
  }
  function close(quiet) {
    if (!V) return; hush(); const v = V;
    try { if (v.mr && v.mr.state !== 'inactive') { v.drop = true; v.mr.stop() } } catch (e) { }
    if (v.rec) URL.revokeObjectURL(v.rec.url);
    document.removeEventListener('keydown', onKey); document.body.style.overflow = v.ov || ''; v.el.remove(); V = null;
    if (!quiet) { v.ctx.onClose && v.ctx.onClose(); try { v.last && v.last.isConnected && v.last.focus() } catch (e) { } }
  }
  const onKey = e => { if (!V) return; if (e.key === 'Escape') close(); else if (V.step === 'read' && e.key === 'ArrowRight') turn(1); else if (V.step === 'read' && e.key === 'ArrowLeft') turn(-1) };
  function turn(d) { const n = V.p + d; if (n < 0) return; hush(); if (n >= V.b.pages.length) { mark(V.sid, V.b.id, { read: 1 }); V.step = 'quiz'; V.q = 0; V.pick = null; V.ok = 0 } else V.p = n; draw() }
  function playPage() {
    hush(); const S = V.b.pages[V.p], run = V.run; let k = 0;
    const step = () => { if (!V || V.run !== run) return; V.el.querySelectorAll('.sn').forEach((x, i) => x.classList.toggle('hl', i === k)); if (k >= S.length) return; TT().say(S[k], .85, () => { k++; step() }) };
    step();
  }
  const credit = b => `<div class="cr"><b>${esc(b.title)}</b><br>${esc(b.credit.by)}${b.credit.pub ? `<br>${esc(b.credit.pub)}` : ''}${b.credit.lic ? `<br><a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">${b.credit.lic}</a> · <a href="${b.credit.src}" target="_blank" rel="noopener">원본 보기</a><br>${b.credit.chg || CHANGED}` : ''}</div>`;
  function draw() {
    const { b, el } = V; let h = '', pg = '';
    if (V.step === 'read') {
      const n = b.pages.length; pg = `${V.p + 1} / ${n}`;
      h = `<img class="im" src="${img(b, V.p)}" alt=""><div class="tx" lang="en">${b.pages[V.p].map((s, i) => `<button class="sn" data-s="${i}">${esc(s)}</button>`).join('')}</div>
      <div class="nav"><button class="ghost" data-a="prev"${V.p ? '' : ' disabled style="opacity:.4"'}>이전</button>${b.pages[V.p].length ? '<button class="speak" data-a="play">▶ 읽어 주기</button>' : ''}<button class="main" data-a="next">${V.p + 1 < n ? '다음' : '퀴즈 풀기'}</button></div>
      ${V.p === 0 ? '<p class="hint">문장을 누르면 그 문장만 들을 수 있어요.</p>' : ''}${V.p === 0 || V.p === n - 1 ? credit(b) : ''}`;
      if (V.p + 1 < n) new Image().src = img(b, V.p + 1);
    } else if (V.step === 'quiz') {
      const [q, o, a] = b.quiz[V.q]; pg = `퀴즈 ${V.q + 1} / ${b.quiz.length}`;
      h = `<div class="qcard"><p class="kind">책 내용 문제</p><p class="q small" lang="en">${esc(q)}</p><div class="opts" lang="en">${o.map((t, i) => `<button class="opt${V.pick === null ? '' : i === a ? ' ok' : i === V.pick ? ' no' : ''}" data-o="${i}"${V.pick === null ? '' : ' disabled'}>${esc(t)}</button>`).join('')}</div>
      ${V.pick === null ? '' : `<div class="fb ${V.pick === a ? 'ok' : 'no'}"><div>${V.pick === a ? 'Great job!' : "Nice try! Let's check."}${V.pick === a ? '' : `<span>정답: ${esc(o[a])}</span>`}</div></div><button class="main" data-a="qnext">${V.q + 1 < b.quiz.length ? '다음' : '녹음하러 가기'}</button>`}</div>`;
    } else if (V.step === 'rec') {
      pg = '녹음';
      if (b.task === 'page') h = `<p class="atitle">Read My Favorite Page</p><p class="asub">마음에 드는 쪽을 고르고, 소리 내어 읽어 녹음해요</p>` + (V.page === null
        ? `<div class="th">${b.pages.map((_, i) => `<button data-pg="${i}"><img src="${img(b, i)}" alt="" loading="lazy">${i + 1}쪽</button>`).join('')}</div>`
        : `<img class="im" style="max-height:34vh" src="${img(b, V.page)}" alt=""><div class="tx" lang="en">${b.pages[V.page].map((s, i) => `<button class="sn" data-s="${i}">${esc(s)}</button>`).join('')}</div>${V.recing || V.sending || V.done ? '' : '<button class="ghost" data-a="repick">다른 쪽 고르기</button>'}`);
      else h = `<p class="atitle">Tell the Story</p><p class="asub">책을 보지 않고, 네 문장 이상으로 줄거리를 이어 말해요</p>${V.done ? '' : '<p class="hint">낱말만 짧게 메모하고, 보면서 말해요. 메모는 선생님께 보내지 않아요.</p>'}<div class="st4">${STEPS.map(([e, k], i) => `<div><label for="dsb-n${i}"><b lang="en">${e},</b><span class="hint">${k}</span></label><textarea id="dsb-n${i}" data-n="${i}" rows="1" maxlength="150" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="짧게 메모해요"${V.recing || V.sending || V.done ? ' readonly' : ''}>${esc(V.note[i] || '')}</textarea></div>`).join('')}</div>`;
      if (b.task !== 'page' || V.page !== null) h += recUi();
    }
    el.innerHTML = `<div class="w"><div class="hd"><button class="x" data-a="close" aria-label="책 닫기">✕</button><b lang="en">${esc(b.title)}</b><span class="pg">${pg}</span></div>${h}</div>`;
    const key = V.step + V.p + V.q + V.page; if (key !== V.key) { V.key = key; el.scrollTop = 0; const f = el.querySelector('.x'); f && f.focus({ preventScroll: true }) }
  }
  function recUi() {
    const on = !!V.ctx.me;
    if (V.done) return `<div class="fb ok"><div>${on ? '선생님께 보냈어요!<span>선생님이 듣고 확인해요.</span>' : '녹음까지 끝냈어요!<span>시험 모드라서 선생님께 보내지는 않았어요.</span>'}</div></div><button class="main" data-a="close">책 닫기</button><button class="ghost" data-a="again">처음부터 다시 읽기</button>${credit(V.b)}`;
    let h = '';
    if (V.recing) return `<button class="main tbtn stop" data-a="stop">■ 녹음 멈추기</button><p class="hint">녹음 중이에요. 다 말하면 멈추기를 눌러요.</p>`;
    if (V.nomic) h += `<p class="hint" style="color:var(--no)">이 화면에서는 마이크를 바로 쓸 수 없어요. 휴대폰 녹음 앱으로 녹음한 뒤 파일을 골라 올려 주세요.</p><label class="main" style="display:grid;place-items:center;cursor:pointer">녹음 파일 올리기<input type="file" accept="audio/*" hidden></label>`;
    else if (!V.sending) h += `<button class="${V.rec ? 'ghost' : 'main'}" data-a="rec">🎙 ${V.rec ? '다시 녹음하기' : '녹음하기'}</button>`;
    if (V.rec) h += `<div class="card" style="margin-top:14px"><b>내 녹음</b><audio controls src="${V.rec.url}" style="width:100%;margin-top:8px"></audio></div><button class="main${V.sending ? ' sending' : ''}" data-a="send">${V.sending ? '보내는 중…' : on ? '선생님께 보내기' : '끝내기'}</button>`;
    if (V.err) h += `<p class="hint" style="color:var(--no)">${esc(V.err)}</p>`;
    return h;
  }
  const setRec = (blob, sec) => { if (V.rec) URL.revokeObjectURL(V.rec.url); V.rec = { blob, url: URL.createObjectURL(blob), sec }; V.err = '' };
  /* 줄거리 메모: 말할 때 보려고 적는 것이라 이 기기에만 남기고 보내지 않아요 */
  function onNote(e) { const n = e.target.dataset.n; if (n === undefined || !V) return; V.note[+n] = e.target.value; mark(V.sid, V.b.id, { note: STEPS.map((_, i) => V.note[i] || '') }) }
  function onFile(e) { const f = e.target.files && e.target.files[0]; if (!f) return; setRec(f, 0); draw() }
  function onClick(e) {
    const t = e.target.closest('button'); if (!t || !V) return; const d = t.dataset, v = V;
    if (d.s !== undefined) { hush(); const S = v.b.pages[v.step === 'read' ? v.p : v.page]; v.el.querySelectorAll('.sn').forEach(x => x.classList.toggle('hl', x === t)); TT().say(S[+d.s], .85, () => t.classList.remove('hl')); return }
    if (d.o !== undefined && v.pick === null) { v.pick = +d.o; if (v.pick === v.b.quiz[v.q][2]) v.ok++; draw(); return }
    if (d.pg !== undefined) { v.page = +d.pg; draw(); return }
    switch (d.a) {
      case 'close': close(); break;
      case 'prev': turn(-1); break;
      case 'next': turn(1); break;
      case 'play': playPage(); break;
      case 'repick': hush(); v.page = null; if (v.rec) { URL.revokeObjectURL(v.rec.url); v.rec = null } draw(); break;
      case 'again': Object.assign(v, { step: 'read', p: 0, done: false, page: null, rec: null, err: '' }); draw(); break;
      case 'qnext': if (v.q + 1 < v.b.quiz.length) { v.q++; v.pick = null } else {
        const first = !(recs(v.sid)[v.b.id] || {}).quiz, n = v.b.quiz.length;
        if (first) mark(v.sid, v.b.id, { quiz: [v.ok, n] });
        if (v.ctx.me && v.ctx.queueSub) v.ctx.queueSub({ lesson: v.b.lesson, act: 'E', actName: `Library 책 · ${v.b.title}`, kind: 'quiz', ok: v.ok, n, status: 'auto', first, ai: { status: 'off' } });
        v.step = 'rec'
      } draw(); break;
      case 'rec': startRec(); break;
      case 'stop': try { v.mr.stop() } catch (er) { v.recing = false; draw() } break;
      case 'send': send(); break;
    }
  }
  function startRec() {
    hush(); const v = V, fail = () => { if (V !== v) return; v.nomic = true; v.recing = false; draw() };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) return fail();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(st => {
      if (V !== v) { st.getTracks().forEach(t => t.stop()); return }
      const mr = new MediaRecorder(st), ch = [], t0 = performance.now(); v.mr = mr;
      mr.ondataavailable = e => ch.push(e.data);
      mr.onstop = () => { st.getTracks().forEach(t => t.stop()); if (v.drop || V !== v) return; v.recing = false; setRec(new Blob(ch, { type: mr.mimeType || 'audio/webm' }), (performance.now() - t0) / 1000); draw() };
      mr.start(); v.recing = true; draw();
    }).catch(fail);
  }
  function send() {
    const v = V, b = v.b; if (!v.rec || v.sending) return;
    const ok = () => { mark(v.sid, b.id, { sent: 1 }); if (V !== v) return; v.sending = false; v.done = true; draw() };
    if (!v.ctx.me) return ok();
    v.sending = true; v.err = ''; draw();
    const Q = v.ctx.QL, what = b.task === 'page' ? `${v.page + 1}쪽 읽기` : '줄거리 말하기', ai = !!(window.QL_AI && QL_AI.rec && v.ctx.me.ai === true);
    const texts = ai ? [b.task === 'page' ? { tag: '읽을 글', q: '', a: b.pages[v.page].join(' ').slice(0, 2500) } : { tag: '책 내용', q: b.title, a: b.pages.map(p => p.join(' ')).join('\n').slice(0, 8000) }] : undefined;
    Q.uploadAudio(v.rec.blob, 'E', b.lesson, ai).then(audio => Q.submit(v.ctx.me, { lesson: b.lesson, act: 'E', actName: `Library 책 · ${b.title} · ${what}`, kind: 'audio', audio, sec: Math.round((v.rec.sec || 0) * 10) / 10, texts, status: 'new', ai: { status: ai ? 'wait' : 'off' } })).then(ok, e => {
      console.warn(e); if (V !== v) return; v.sending = false; const c = String(e && e.code || '');
      v.err = !navigator.onLine || /network|retry-limit/.test(c) ? '보내지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요.' : `보내지 못했어요. 선생님께 이 문구를 알려 주세요: ${c || 'unknown'}`; draw() });
  }

  window.DSBooks = { BOOKS, EBOOKS, ebooks, isRead, open, close };

  /* 선생님 미리보기: 주소 끝에 ?books=1 을 붙이면 로그인 없이 책을 모두 볼 수 있어요 (제출 안 됨) */
  if (new URLSearchParams(location.search).get('books') === '1') addEventListener('DOMContentLoaded', () => {
    addCss(); const el = document.createElement('div'); el.className = 'dsb'; el.style.zIndex = 15;
    const KEY = [...new Set([...EBOOKS, ...BOOKS].map(b => `${b.lv}|${b.lesson}`))].sort();
    const list = () => { el.innerHTML = `<div class="w"><p class="atitle">Library 책 미리보기</p><p class="asub">선생님 확인용이에요. 녹음과 퀴즈는 보내지지 않아요.</p>${KEY.map(k => { const [lv, n] = k.split('|'), A = ebooks(lv, +n), B = BOOKS.filter(b => b.lv === lv && b.lesson === +n); return `<p class="sec">${lv.replace('-', ' ')}권 L${n} <span>${A.length ? '이번 레슨 책' : ''}</span></p>${A.map(b => cardOf(b, '')).join('')}${B.length ? `<p class="sec"><span>더 읽기</span></p>${B.map(b => cardOf(b, '')).join('')}` : ''}` }).join('')}</div>` };
    list(); el.addEventListener('click', e => { e.stopPropagation(); const t = e.target.closest('[data-book]'); if (t) open(t.dataset.book, { onClose: list }) }); document.body.appendChild(el);
  });
})();
