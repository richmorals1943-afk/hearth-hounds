// Dedicated Breed vs. Breed pages.
//
// Each entry is one static page at /compare/<slug>/. Both breed slugs must
// exist in src/content/breeds. The page template reads the live collection
// for size, coat, and the other card facts, so a number on the comparison
// table cannot drift from the breed page.

import { pageHref } from "./page-href";

export type BreedComparison = {
  slug: string;
  a: string;
  b: string;
  title: string;
  description: string;
  cardBlurb: string;
  verdict: string;
  temperament: string[];
  grooming: string[];
  exercise: string[];
  chooseA: string[];
  chooseB: string[];
  related: string[];
};

export const COMPARISONS: BreedComparison[] = [
  {
    slug: "golden-retriever-vs-labrador-retriever",
    a: "golden-retriever",
    b: "labrador-retriever",
    title: "Golden Retriever vs. Labrador Retriever",
    description:
      "Golden Retriever vs. Labrador Retriever: size, shedding, grooming, energy, and which family dog fits your home.",
    cardBlurb: "Two family retrievers. The coat, the energy, and the health questions are not the same.",
    verdict:
      "Both are large, people-focused retrievers that usually do well with children. A Golden asks for more brushing and a standing conversation about cancer. A Labrador sheds hard from a short coat and wants a longer, busier day. Pick the dog whose daily work you will actually do.",
    temperament: [
      "A Golden Retriever is often gentle, patient, and a little slow to grow up. Many are soft. A harsh tone lands harder than it needs to, and they want to be included in the life of the house. Left out, they get noisy or destructive.",
      "A Labrador Retriever is cheerful, outgoing, and a little rude in a lovable way. They lean, carry shoes, and assume every visitor came to see them. They usually do well with children because the default mood is play. A seventy-pound greeting is still seventy pounds.",
      "Both want a person. The Golden is often the softer roommate. The Labrador is often the louder, hungrier athlete. Neither is a dog you can leave to invent its own day.",
    ],
    grooming: [
      "A Golden's coat is long and feathered. Brush down to the skin every week so the ears and tail do not mat, and plan on hair through the year, with a heavier shed when the seasons change. Mud dries into felt if you wait.",
      "A Labrador's coat is short, dense, and a bit oily. A weekly brush is enough for most of the year. Brush daily when the undercoat lets go. Expect heavy shedding. Those are not low-allergy weeks.",
      "If you want less coat work, the Labrador is the easier of the two. If you can live with feathers and a vacuum, the Golden's extra grooming is the trade for that softer outline.",
    ],
    exercise: [
      "A Golden wants a walk plus a chance to swim or retrieve. They are not quite as relentless as some field Labs, but a Golden with nothing to carry will try to solve that indoors.",
      "A Labrador wants real activity most days. Retrieving, swimming, and short obedience sessions fit. They will keep going on a summer hike after they should stop, so you have to call it. Food motivation makes training easier and weight gain easier too.",
      "Both learn well with short, cheerful lessons. The Labrador usually needs more miles. The Golden usually needs more coat care after those miles.",
    ],
    chooseA: [
      "You want a gentler, people-obsessed retriever and you will brush a feathered coat.",
      "A slightly lower energy score than a Labrador fits your week better.",
      "You are ready to ask plainly about cancer, hips, elbows, eyes, and hearts.",
    ],
    chooseB: [
      "You want a sturdier short coat and you can live with heavy shedding.",
      "You can give a high-energy dog a real outing most days, not a lap around the block.",
      "You will measure meals. A food-loving Labrador gains weight easily.",
    ],
    related: [
      "bernese-mountain-dog-vs-golden-retriever",
      "poodle-vs-goldendoodle",
      "goldendoodle-vs-labradoodle",
    ],
  },
  {
    slug: "goldendoodle-vs-labradoodle",
    a: "goldendoodle",
    b: "labradoodle",
    title: "Goldendoodle vs. Labradoodle",
    description:
      "Goldendoodle vs. Labradoodle: size, coat, energy, and shedding. Both are mixed breeds, and neither is a promise against allergies.",
    cardBlurb: "Two Poodle mixes. Size follows the Poodle parent, and a curly coat is not a guarantee.",
    verdict:
      "Both are mixed breeds, not AKC dogs, and both can shed more than the sales pitch. A standard Goldendoodle is often the softer, slightly calmer people dog. A Labradoodle is often busier and wants a longer day. Ask which Poodle size was used, and meet the adult coat.",
    temperament: [
      "A Goldendoodle is a Golden Retriever and Poodle mix. Many are soft with people and patient with children who are not allowed to climb a 60-pound dog. They want to be in the room. A harsh tone lands hard, which they share with a lot of Goldens.",
      "A Labradoodle is a Labrador Retriever and Poodle mix, the first of the famous doodles. They are outgoing and ridiculous about being included. A Labrador's appetite and a Poodle's brains is a lively combination. Food on the counter is not safe.",
      "Coat, size, and temperament vary, including between puppies in one litter. An Australian Labradoodle can include more than a Labrador and a Poodle. Ask what is actually in the pedigree.",
    ],
    grooming: [
      "Both coats can be curls, waves, or something closer to the retriever parent. Hair that hangs on the dog needs brushing several times a week and a clip on a schedule.",
      "A curly coat often sheds less than a Golden or a Labrador. That is the honest claim. A first cross can still shed plenty. No generation is hypoallergenic.",
      "The Goldendoodle card lists grooming at 5. The Labradoodle card lists 4. Either way, skip the brush and the coat mats. Damp ears under a heavy coat need checking.",
    ],
    exercise: [
      "A standard Goldendoodle wants a real outing most days: a walk, some training, maybe a retrieve. A mini needs less distance and the same attention.",
      "A Labradoodle wants a long outing most days, plus something to carry or figure out. A walk around the block is a start, not the day. Energy on the card is 5, against 4 for the Goldendoodle.",
      "Both are built to learn. Short, cheerful lessons go further than repeating a command after the dog has checked out.",
    ],
    chooseA: [
      "You want the friendlier, slightly calmer doodle and you will keep a groomer on the calendar.",
      "You understand the card is the standard size, about 50 to 90 pounds, and minis are a different dog.",
      "You will ask about hips, elbows, eyes, and the Golden side's cancer reports.",
    ],
    chooseB: [
      "You want a busier doodle and you can give a high-energy dog a long day.",
      "You will ask whether the dog is a Labrador-Poodle cross or an Australian Labradoodle with more breeds in it.",
      "You can live with brushing, clips, and the fact that low shedding is a hope, not a promise.",
    ],
    related: [
      "poodle-vs-goldendoodle",
      "golden-retriever-vs-labrador-retriever",
      "cavapoo-vs-cockapoo",
    ],
  },
  {
    slug: "french-bulldog-vs-pug",
    a: "french-bulldog",
    b: "pug",
    title: "French Bulldog vs. Pug",
    description:
      "French Bulldog vs. Pug: size, shedding, breathing, energy, and which small companion fits an apartment.",
    cardBlurb: "Two flat-faced companions. The Pug sheds more. Both need cool air and a careful vet.",
    verdict:
      "Both are small, comic companions with flat faces, low energy, and real medical fine print. A French Bulldog usually sheds less. A Pug is smaller, often lives longer on the card, and leaves more hair than people expect. Neither is a hiking dog, and neither belongs in a hot car.",
    temperament: [
      "A French Bulldog is affectionate, playful, and often stubborn. They are usually good with children who treat them as a sturdy little dog. Their backs are a known weak point, so jumping off beds is worth preventing.",
      "A Pug is comic, affectionate, and even-tempered, and stubborn about training. Many do well with children who are gentle. Short, cheerful lessons beat a long argument.",
      "Both can live in an apartment if someone is honest about heat, noise from breathing, and the vet bills. Lower energy is a real advantage. It is not the same thing as being low maintenance.",
    ],
    grooming: [
      "A French Bulldog's short coat sheds less than a retriever's. The face folds still need a wipe so they stay dry. Nails, ears, and any deep tail fold are the grooming that matters.",
      "A Pug's coat is short and double. People buy a tidy little dog and then find hair on everything, with a heavier shed when the seasons change. Shedding on the card is heavy. This is not a low-shed breed.",
      "If hair on the sofa is the deciding fact, the French Bulldog is the cleaner of the two. Both still need face care that a bath often misses.",
    ],
    exercise: [
      "Two or three short, cool walks and some indoor play cover a French Bulldog's day. They are not jogging partners. If the dog is laboring to breathe, stop.",
      "Two easy walks and some indoor play cover a lot of Pug days. They are not hiking dogs, and they are not zero-exercise dogs. Extra weight makes breathing and joints worse.",
      "Both overheat. They belong in air-conditioned weather, off the midday sidewalk, and in a harness rather than a collar that presses on the airway.",
    ],
    chooseA: [
      "You want a small companion that usually sheds less than a Pug.",
      "You can keep a flat-faced dog cool and you will treat noisy breathing as a vet question.",
      "You will protect the back: no leaping off furniture as a sport.",
    ],
    chooseB: [
      "You want the smaller, often longer-lived companion on these cards, about 14 to 18 pounds.",
      "You can live with heavy shedding from a short double coat.",
      "You will watch the eyes, the heat, and the food bowl as carefully as the walks.",
    ],
    related: [
      "shih-tzu-vs-maltese",
      "cavalier-king-charles-spaniel-vs-bichon-frise",
      "beagle-vs-dachshund",
    ],
  },
  {
    slug: "german-shepherd-vs-rottweiler",
    a: "german-shepherd",
    b: "rottweiler",
    title: "German Shepherd vs. Rottweiler",
    description:
      "German Shepherd vs. Rottweiler: size, energy, shedding, kids, and which working dog fits an experienced home.",
    cardBlurb: "Two German working dogs. One is a herding partner. The other is a heavier guardian.",
    verdict:
      "Both are large, watchful dogs that need training and a job. A German Shepherd is usually the more openly trainable herding dog, and the card says usually good with kids. A Rottweiler is heavier, more reserved, and a poor first dog. Neither belongs in a home that wants the dog to invent the rules.",
    temperament: [
      "A German Shepherd notices everything and would like you to explain, clearly, what you want done. With people they know they are loyal. With strangers they tend to watch first. Children in their own family are usually fine when the dog has been taught that kids are included.",
      "A Rottweiler is a confident guardian that watches first. With their own family they can be calm and affectionate in a serious way. Older children often do fine. Visiting children and rough games are a different matter. The card says better with older kids.",
      "Early, kind socialization is part of raising either dog. A first home, or a house that wanted a casual greeter, is a poor place to start with a Rottweiler. A bored shepherd invents a job you may not like.",
    ],
    grooming: [
      "A German Shepherd's double coat sheds hard, especially a couple of times a year. Brushing several times a week keeps the tumbleweeds smaller. It does not stop them.",
      "A Rottweiler's coat is short and double. A weekly brush covers most weeks. You will still find black hairs, and a bit more when the seasons change. It is not a retriever's shed, and it is not a low-shed coat.",
      "If furniture hair is the deciding fact, the Rottweiler is the lighter shedder. Both still need nails, teeth, and a lean body more than frequent baths.",
    ],
    exercise: [
      "A German Shepherd wants a job that uses its brain: scent work, rally, or a long walk with turns and sniffing. Laps of a fence do less than that. Energy on the card is 5.",
      "A Rottweiler wants a long daily outing and some training. They are strong enough to pull you over if leash manners were skipped. Energy on the card is 4. In heat, quit before the dog does.",
      "Both learn. The shepherd is often described as trainable on the breed page. The Rottweiler needs a person who will train and socialize on purpose, not someone hoping size will do the work.",
    ],
    chooseA: [
      "You want a herding partner that is usually good with the children it lives with.",
      "You can brush a heavy-shedding double coat and give the dog a thinking job most days.",
      "You will ask about hips, elbows, and degenerative myelopathy.",
    ],
    chooseB: [
      "You have already lived with a dog, and you want a heavier guardian, not a first pet.",
      "You can handle 80 to 135 pounds and a dog that is better with older kids.",
      "You will ask about hips, elbows, heart disease, cancer, and bloat.",
    ],
    related: [
      "boxer-vs-doberman-pinscher",
      "australian-shepherd-vs-border-collie",
      "siberian-husky-vs-alaskan-malamute",
    ],
  },
  {
    slug: "bernese-mountain-dog-vs-golden-retriever",
    a: "bernese-mountain-dog",
    b: "golden-retriever",
    title: "Bernese Mountain Dog vs. Golden Retriever",
    description:
      "Bernese Mountain Dog vs. Golden Retriever: size, lifespan, shedding, energy, and which gentle large dog fits your home.",
    cardBlurb: "Two gentle large dogs. The Bernese is bigger, shorter-lived, and heavier coated.",
    verdict:
      "Both are affectionate large dogs that often do well with children. A Golden is smaller, usually lives longer, and wants more daily retrieve-and-walk energy. A Bernese is a calm giant with a short published lifespan and a coat that takes over the house. Kind is not the same as easy.",
    temperament: [
      "A Bernese Mountain Dog is usually affectionate with its own people and often patient with children. The patience is not the same as being small. A greeting is a chest-height lean. Train it early, because you will not out-muscle an adult.",
      "A Golden Retriever is gentle, patient, and people-obsessed. Many are soft. They want to be included. A two-year-old Golden may still have the judgment of someone who has just discovered mud.",
      "Both dislike an empty house. The Bernese is the slower, heavier roommate. The Golden is the busier one who still wants a job.",
    ],
    grooming: [
      "A Bernese coat is long and double. It sheds all year and blows the undercoat in handfuls. Brush several times a week, down to the skin, or the pants on the hind legs mat. A shaved Bernese is a dog with a ruined coat.",
      "A Golden's feathered coat also sheds and mats. Weekly brushing down to the skin is the standing appointment. After a wet walk, check the feathers before the dog gets on the bed.",
      "Both are heavy shedders. The Bernese is the larger hair project. Neither coat is a reason to skip the vacuum.",
    ],
    exercise: [
      "An adult Bernese fits a daily walk and some play. They are not a sprint breed, and they overheat under that coat. Puppies should not be jogged. Summer walks belong in the morning or evening.",
      "A Golden wants a walk plus a chance to swim or retrieve. Energy on the card is 4, against 3 for the Bernese.",
      "Neither is an apartment dog. Both need room, a car that can carry them, and a person who will train a strong dog before the manners arrive.",
    ],
    chooseA: [
      "You want a calmer giant and you can live with a published lifespan of about 7 to 10 years.",
      "You have room for 70 to 115 pounds and a coat that sheds in handfuls.",
      "You will ask about cancer, hips, elbows, and bloat before you fall for the face.",
    ],
    chooseB: [
      "You want a slightly smaller, busier retriever with a longer published lifespan.",
      "You will brush feathers and plan for heavy shedding.",
      "You are ready to talk plainly about cancer, hips, elbows, eyes, and hearts.",
    ],
    related: [
      "golden-retriever-vs-labrador-retriever",
      "great-dane-vs-great-pyrenees",
      "poodle-vs-goldendoodle",
    ],
  },
  {
    slug: "beagle-vs-dachshund",
    a: "beagle",
    b: "dachshund",
    title: "Beagle vs. Dachshund",
    description:
      "Beagle vs. Dachshund: size, barking, kids, backs, and which small hound fits your home.",
    cardBlurb: "Two small hounds with opinions. One follows a scent in a pack. The other is built long and low.",
    verdict:
      "Both are small hounds whose noses outrank a casual recall. A Beagle is usually merrier with children and other dogs, and louder in a pack-hound way. A Dachshund is devoted, stubborn, and built around a long back that jumping can hurt. Neither is a silent apartment ornament.",
    temperament: [
      "A Beagle is generally easy with children and other dogs. They are less reliable off leash than a retriever. A bored Beagle sings, and that bay carries farther than new owners expect.",
      "A Dachshund is devoted and often funny, and also stubborn. A lot of them bark more than a new owner expects from a small dog. Toddlers and a long back are a poor mix. The card says better with older kids.",
      "A fence or a long line is a kindness for both. A rabbit will outrank your recall.",
    ],
    grooming: [
      "A Beagle's short coat needs a weekly brush and a careful look in those long ears. Shedding is moderate. After a muddy walk, a towel does more than a bath.",
      "A Dachshund comes in three coats. Smooth needs a weekly brush and still leaves short hairs. Long coats need a comb. Wire coats need more work if you want the jacket to stay correct. None of the three is a non-shedding coat.",
      "Ears are the Beagle's maintenance chore. The Dachshund's everyday risk is the spine, not the brush.",
    ],
    exercise: [
      "A Beagle needs a real outing most days, and the best walks let the dog use its nose. Energy on the card is 4. Scent games are the point, not a gimmick.",
      "A Dachshund's normal day is two decent walks and some sniffing. They should not be doing stairs as a sport or jumping down from the bed. Energy on the card is 3. Keep them lean.",
      "Training works for a Beagle when you are more interesting than the smell. A Dachshund learns, and then argues. Short sessions beat a lecture for both.",
    ],
    chooseA: [
      "You want a merry small hound that is usually good with kids and other dogs.",
      "You can live with a bay that carries, and you will check those long ears.",
      "You have a fence or a long line, because recall is not this breed's gift.",
    ],
    chooseB: [
      "You want a devoted, lower-slung hound and your household is mostly older kids or adults.",
      "You will stop the sofa jumps and keep the dog lean, because the back is the practical problem.",
      "You can live with barking and a stubborn streak in a small body.",
    ],
    related: [
      "pembroke-welsh-corgi-vs-dachshund",
      "french-bulldog-vs-pug",
      "cavalier-king-charles-spaniel-vs-bichon-frise",
    ],
  },
  {
    slug: "cavapoo-vs-cockapoo",
    a: "cavapoo",
    b: "cockapoo",
    title: "Cavapoo vs. Cockapoo",
    description:
      "Cavapoo vs. Cockapoo: size, coat, energy, and health questions. Both are mixed breeds, not AKC dogs.",
    cardBlurb: "Two small Poodle mixes. The Cavalier heart questions stay with the Cavapoo.",
    verdict:
      "Both are small mixed breeds with coats that need a groomer, and neither is hypoallergenic. A Cavapoo is often the gentler, slightly calmer lap dog, with the Cavalier's heart questions still in the family. A Cockapoo is often merrier and busier, with spaniel ears that need checking. Meet the parents, and ask what they weigh.",
    temperament: [
      "A Cavapoo is generally gentle and happy to follow a person from room to room. Children who are old enough to be soft with a small dog do well. Left alone all day, a lot of them fret.",
      "A Cockapoo tends to be merry and attached. Many do well with gentle children. They notice the doorbell, and some of them comment on it. A full workday alone is a poor fit.",
      "Neither is a mini-to-standard lineup the way a Goldendoodle is. Most of these dogs are small. A Standard Poodle parent can still make a larger Cockapoo. Ask what both parents weigh.",
    ],
    grooming: [
      "Both coats are wavy or curly and happy to mat. Brush several times a week and keep a groomer on the calendar. Grooming on both cards is 4.",
      "A curly coat often sheds less than a spaniel's. That is not a promise, and an F1 can still drop hair. Hair, dander, and saliva can bother someone even when the floor stays tidy.",
      "Ears are the health chore hiding in the hairstyle, especially on a Cockapoo and still on a Cavapoo. A heavy ear coat that stays damp is how infections get a head start.",
    ],
    exercise: [
      "A Cavapoo's ordinary day is a walk and some play in the house. They are not hiking dogs, and they are not couch statues. Energy on the card is 3.",
      "A Cockapoo wants a good walk and a chance to play. They have more spaniel in them than a toy lap dog does, so a stroll to the mailbox is thin. Energy on the card is 4.",
      "Both like short, light training games. They want to be in the life of the house, not stored until evening.",
    ],
    chooseA: [
      "You want the gentler, slightly calmer small mix and someone is home for much of the day.",
      "You will ask what heart checks the Cavalier parent had, including mitral valve disease.",
      "You can brush a coat several times a week and keep a groomer.",
    ],
    chooseB: [
      "You want a merrier small mix with a bit more daily energy.",
      "You will check the ears as carefully as the haircut.",
      "You understand this is a mixed breed, and low shedding is not guaranteed.",
    ],
    related: [
      "goldendoodle-vs-labradoodle",
      "cavalier-king-charles-spaniel-vs-bichon-frise",
      "poodle-vs-goldendoodle",
    ],
  },
  {
    slug: "cavalier-king-charles-spaniel-vs-bichon-frise",
    a: "cavalier-king-charles-spaniel",
    b: "bichon-frise",
    title: "Cavalier King Charles Spaniel vs. Bichon Frise",
    description:
      "Cavalier King Charles Spaniel vs. Bichon Frise: size, shedding, grooming, health, and which small companion fits.",
    cardBlurb: "Two small companions. The Cavalier sheds more. The Bichon needs the clip.",
    verdict:
      "Both are small, affectionate companions that want someone home. A Cavalier is the easier coat and the harder heart conversation. A Bichon sheds less and mats if you skip the brush and the clip. Neither is a dog to leave alone from morning to night.",
    temperament: [
      "A Cavalier is generally gentle with children and openly happy about visitors. They follow you from room to room. Left alone all day, many of them fret. They can be snuffly, and they heat up faster than a long-nosed dog.",
      "A Bichon usually wants to be with someone and can be content in an apartment if they are not left alone. Left alone, many bark or chew. They are often good with gentle children, and they can be sensitive to a harsh tone.",
      "House training can take patience with a Bichon. A curly coat hides accidents. A Cavalier's friendliness is real. So is the health bill. Read that before you fall for the face.",
    ],
    grooming: [
      "A Cavalier's silky coat sheds moderately. Brush several times a week so the ears and leg feathers do not mat, and check those long ears for moisture. Grooming on the card is 3.",
      "A Bichon's curly coat sheds less because the hair hangs in the curls. Skip the brush and it mats to the skin. Plan on brushing several times a week and a real clip. Grooming on the card is 5. Low shedding is not a promise against allergies.",
      "If you want less hair on the floor, the Bichon is the usual pick, and the grooming bill is the price. If you want less clip work, the Cavalier is the easier coat.",
    ],
    exercise: [
      "A daily walk and some play cover an ordinary day for both. Neither is a jogging breed. Energy on both cards is 3.",
      "A Cavalier will often agree to a longer outing than a Chihuahua and then be just as happy to nap. If the dog is laboring to breathe, stop.",
      "A Bichon enjoys a game and then a lap. Heat and a full show coat are a bad pair. A pet clip is easier to live with in summer.",
    ],
    chooseA: [
      "You want a gentle spaniel and you can live with moderate shedding.",
      "You will ask about heart checks. Mitral valve disease is common enough that it is not a footnote.",
      "Someone is home enough that a shadow dog is not left alone all day.",
    ],
    chooseB: [
      "You want a cheerful small dog that usually sheds less, and you will pay for grooming.",
      "You can brush several times a week, or you already have a groomer.",
      "You will keep the face clean and the eyes clear of hair.",
    ],
    related: [
      "shih-tzu-vs-maltese",
      "cavapoo-vs-cockapoo",
      "french-bulldog-vs-pug",
    ],
  },
  {
    slug: "australian-shepherd-vs-border-collie",
    a: "australian-shepherd",
    b: "border-collie",
    title: "Australian Shepherd vs. Border Collie",
    description:
      "Australian Shepherd vs. Border Collie: energy, herding, kids, shedding, and which working dog fits an active home.",
    cardBlurb: "Two high-drive herding dogs. Neither is a casual couch pet.",
    verdict:
      "Both are medium herding dogs with energy 5, heavy shedding, and a habit of inventing work when the day is empty. A Border Collie is often the more intense specialist. An Australian Shepherd is often the slightly heavier, more openly attached partner. Neither is a casual children's dog, and neither is finished by a walk around the block.",
    temperament: [
      "An Australian Shepherd attaches hard to its person. Running children, bikes, and the other dog can get a nip at the heel because that is how the breed steers stock. Older kids who move calmly do better. The card says better with older kids.",
      "A Border Collie is famous for being smart. That is not the same as being easy. With nothing to herd they invent a job: the children, the cat, the shadows. They are usually sensitive. Hard corrections shut them down or make them frantic.",
      "A first home that has never lived with a dog is a hard place to start with a Border Collie. A backyard and a bored Aussie is how fences get dug under. Both need a plan, not a hope.",
    ],
    grooming: [
      "Both have double coats that shed through the year and harder when the seasons change. Brush several times a week, and more during the blow. Grooming on both cards is 3. Shedding on both cards is heavy.",
      "Do not clip an Aussie's coat for convenience. It is insulation in both directions. A smooth-coated Border Collie sheds less volume than a rough-coated one and still is not a low-shed breed.",
      "Hair is part of living with either dog. The bigger daily cost is the work they need, not the brush.",
    ],
    exercise: [
      "An Aussie wants a long walk plus training, herding, or a puzzle. A ball tossed twice will not do. The breed was made for long days, and a dog that will not quit still needs you to quit for it.",
      "A Border Collie wants a long outing plus something to solve: fetch with rules, agility, scent work, or a farm chore. A fenced yard is not a substitute. They will run the fence and still be unfinished.",
      "Both learn quickly with short, fair lessons. The training is the easy part compared with filling the day.",
    ],
    chooseA: [
      "You want a loyal herding partner and you can give a job every day.",
      "Your household is older kids or adults who will not be treated as sheep.",
      "You will ask about hips, eyes, MDR1, and merle-to-merle breeding.",
    ],
    chooseB: [
      "You want the more intense herding mind and you already know how to live with a working dog.",
      "You can fill a high-drive day with more than a yard and a hope.",
      "You will use short, fair lessons. This is a sensitive dog, not a project for harsh corrections.",
    ],
    related: [
      "german-shepherd-vs-rottweiler",
      "siberian-husky-vs-alaskan-malamute",
      "boxer-vs-doberman-pinscher",
    ],
  },
  {
    slug: "siberian-husky-vs-alaskan-malamute",
    a: "siberian-husky",
    b: "alaskan-malamute",
    title: "Siberian Husky vs. Alaskan Malamute",
    description:
      "Siberian Husky vs. Alaskan Malamute: size, energy, shedding, recall, and which northern dog fits your home.",
    cardBlurb: "Two northern sled dogs. The Malamute is the heavier freight dog.",
    verdict:
      "Both are friendly northern dogs with coats that blow, opinions about recall, and a talent for leaving a yard. A Husky is the lighter, higher-energy runner. A Malamute is the heavier hauler. Neither is a casual apartment dog, and neither should be shaved for summer.",
    temperament: [
      "Most Huskies like people, including strangers, and they are usually good with children who can stay on their feet. They talk. They are famous escape artists. Other small pets are a prey question.",
      "Malamutes are usually affectionate with people and can be good with children when the adults are in charge. They are strong enough to pull a person over before the manners arrive. They are independent, diggers, and talkers.",
      "A fence for either dog has to be taller and tighter than the one that holds a Labrador. Friendliness is real. Obedience, in the retriever sense, is not part of the deal.",
    ],
    grooming: [
      "A Husky's double coat sheds modestly until it doesn't. Once or twice a year the undercoat blows. Brush several times a week, and daily during the blow. Do not shave the coat to keep the dog cool.",
      "A Malamute's dense double coat sheds through the year and blows in clumps. White and gray hair will be part of the furniture. Shaving does not create a low-shed Malamute.",
      "Both cards list heavy shedding and grooming 3. The house will look like you own a second dog made of fluff when the seasons change.",
    ],
    exercise: [
      "A Husky is a high-drive dog. Energy on the card is 5. A walk around the block does not spend it. Recall is the rude surprise. Trails are for a long line unless you have earned an off-leash dog the hard way.",
      "A Malamute wants a long outing and something to pull. Energy on the card is 4. Weight pulling, hiking, or skijoring fits an adult. Puppies should not be loaded or jogged.",
      "Both overheat. The coat is a winter tool. In summer, go early, carry water, and stop before enthusiasm does.",
    ],
    chooseA: [
      "You want the lighter, faster northern dog and you can give miles most days.",
      "You will build a serious fence and you can live with a howl.",
      "You will ask about eyes, including cataracts and progressive retinal atrophy.",
    ],
    chooseB: [
      "You want a heavier freight dog and you can handle 75 to 85 pounds of sled-dog opinion.",
      "You have a sedentary house? This is the wrong northern dog, and so is the Husky.",
      "You will ask about hips, eyes, and thyroid, and you will not shave the coat.",
    ],
    related: [
      "australian-shepherd-vs-border-collie",
      "german-shepherd-vs-rottweiler",
      "great-dane-vs-great-pyrenees",
    ],
  },
  {
    slug: "boxer-vs-doberman-pinscher",
    a: "boxer",
    b: "doberman-pinscher",
    title: "Boxer vs. Doberman Pinscher",
    description:
      "Boxer vs. Doberman Pinscher: size, energy, kids, heat, and which working dog fits your home.",
    cardBlurb: "Two German working dogs. One is the clown. The other is the alert partner.",
    verdict:
      "Both are large, high-energy working dogs with short coats and a need for training. A Boxer is often the clownish family dog, with a short muzzle that makes heat a real limit. A Doberman is the sleeker, more watchful partner, and a poor first dog. Neither is finished by a lap of the block.",
    temperament: [
      "Most Boxers want to be in the middle of the family and are patient with children who can stay standing when a bouncy dog arrives. They are often good with the kids they live with. Left alone and under-exercised, they chew.",
      "A Doberman attaches hard to its people and notices strangers. Many are fine with the kids they were raised with. The card says better with older kids. They are the wrong experiment for a first-time owner or a busy house of visiting children.",
      "Socializing a Doberman early is the work. A Boxer is more openly goofy, and a friendly slam into a toddler is still a slam.",
    ],
    grooming: [
      "A Boxer's coat is short and sleek. A weekly brush and a wipe of mud cover most grooming. Shedding is moderate. The face wrinkles should stay dry.",
      "A Doberman's coat is short. A weekly brush and a damp cloth cover it. Shedding is moderate: short hairs, not a double-coat blizzard.",
      "Grooming is the easy part for both. The heart questions, the training, and the exercise are the cost of the outline.",
    ],
    exercise: [
      "A Boxer wants a long outing, a game, and some training. Energy on the card is 5. The short face is the limit. In heat, go early and stop before enthusiasm does.",
      "A Doberman needs a long run, a hard training session, or both. Energy on the card is 5. A young Doberman left unfinished finds a project indoors.",
      "Both learn. The Doberman page calls them trainable and still says they are not a first dog. The Boxer page asks for exercise the grin does not advertise.",
    ],
    chooseA: [
      "You want a playful family working dog and you can spend a high-energy day.",
      "You will take heat seriously because of the short muzzle.",
      "You will ask about heart disease, cancer, hips, and bloat.",
    ],
    chooseB: [
      "You have already lived with a dog, and you want an alert, high-drive partner.",
      "You can socialize on purpose and you do not need a casual greeter.",
      "You will ask about dilated cardiomyopathy, hips, and von Willebrand disease.",
    ],
    related: [
      "german-shepherd-vs-rottweiler",
      "australian-shepherd-vs-border-collie",
      "siberian-husky-vs-alaskan-malamute",
    ],
  },
  {
    slug: "pembroke-welsh-corgi-vs-dachshund",
    a: "pembroke-welsh-corgi",
    b: "dachshund",
    title: "Pembroke Welsh Corgi vs. Dachshund",
    description:
      "Pembroke Welsh Corgi vs. Dachshund: size, shedding, barking, backs, and which long-bodied small dog fits.",
    cardBlurb: "Two long, low dogs. One herds. The other was built to go to ground.",
    verdict:
      "Both are short-legged, long-bodied dogs that bark and should not spend the day jumping off furniture. A Corgi is a herding dog with a heavy shed and a habit of steering heels. A Dachshund is a hound with a spine that discs can hurt. Neither is a casual toddler dog, and neither is low-energy just because the legs are short.",
    temperament: [
      "A Pembroke is affectionate and often funny, and they bark. A corgi left to manage the household will try to herd the children, the cat, and the vacuum. Older kids who move calmly do better. The card says better with older kids.",
      "A Dachshund is devoted and often funny, and stubborn. Toddlers and a long back are a poor mix. Being picked up wrong, or racing off a couch, is how discs get hurt. The card also says better with older kids.",
      "Both want to be in the middle of the family. A bored one is a loud one. A fence matters more than a hope about recall.",
    ],
    grooming: [
      "A Corgi's double coat sheds, and a couple of times a year it sheds in handfuls. Brush several times a week, and daily when the undercoat lets go. Do not shave it. Shedding on the card is heavy.",
      "A Dachshund's shedding depends on the coat. Smooth still leaves short hairs. Long and wire need more work. Shedding on the card is moderate. None of the three coats is non-shedding.",
      "If furniture hair is the deciding fact, the Dachshund is usually the lighter shedder. The Corgi is the small dog with a surprisingly large coat.",
    ],
    exercise: [
      "A Corgi needs a real walk and something to think about most days. Energy on the card is 4. Limit jumping off furniture. Stairs all day and extra weight are unkind to the back.",
      "A Dachshund's normal day is two decent walks and some sniffing. Energy on the card is 3. They should not be doing stairs as a sport. Keep them lean.",
      "Short legs do not mean a short day for a Corgi. A Dachshund needs less engine and more care about the spine.",
    ],
    chooseA: [
      "You want a bold little herding dog and you can live with heavy shedding and a big bark.",
      "Your household is older kids or adults who will not be nipped at the heel.",
      "You will keep the dog lean and limit the furniture leaps.",
    ],
    chooseB: [
      "You want a devoted hound and you will protect a long back from jumps and extra weight.",
      "You can live with stubbornness and barking in a small body.",
      "You will pick the coat type on purpose, because smooth, long, and wire are different chores.",
    ],
    related: [
      "beagle-vs-dachshund",
      "french-bulldog-vs-pug",
      "australian-shepherd-vs-border-collie",
    ],
  },
  {
    slug: "shih-tzu-vs-maltese",
    a: "shih-tzu",
    b: "maltese",
    title: "Shih Tzu vs. Maltese",
    description:
      "Shih Tzu vs. Maltese: size, coat, kids, grooming, and which small companion fits an apartment.",
    cardBlurb: "Two toy companions with coats that mat. The Maltese is the smaller, more fragile dog.",
    verdict:
      "Both are small companions that shed less than a double coat and mat if you skip the brush. A Shih Tzu is the sturdier lap dog, and the card says usually good with kids who sit on the floor. A Maltese is tiny, often better in an adult household, and easy to injure. Neither is hypoallergenic, and neither is a no-grooming dog.",
    temperament: [
      "A Shih Tzu usually wants to be in the room with someone, and many are outgoing with guests once they know the house. They can live in an apartment if someone is around. They are stubborn in a mild way. House training can take longer than people expect.",
      "A Maltese usually wants to be with someone and can be content in an apartment if they are not left alone. They are too small for a house of young children. A lot of them nip when picked up roughly. The card says better with older kids.",
      "Children need to sit on the floor with a Shih Tzu instead of carrying them like a toy. A Maltese is even easier to hurt. An adult household that likes a shadow fits the Maltese better.",
    ],
    grooming: [
      "A Shih Tzu's coat is hair. Left long, it mats behind the ears and in the beard. Daily brushing, or a shorter pet clip plus a groomer, is the real choice. Grooming on the card is 5. Shedding is low. That is not a promise against allergies.",
      "A Maltese coat is long, white, and silky. A long coat needs a daily brush to the skin. A short pet clip still needs upkeep. The white shows dirt and tear stains immediately.",
      "Both cards list grooming 5 and low shedding. The work is the same kind of work. The Maltese is the smaller body doing it.",
    ],
    exercise: [
      "A couple of easy walks and some indoor play are enough for a lot of Shih Tzu days. Heat matters because the face is short. A harness is kinder than a collar.",
      "Two short walks and some indoor play are a full day for many Maltese. They still need to go out, and they still need manners. Watch the heat, the cold, and fence gaps a 5-pound dog can slip through.",
      "Neither is a hiking breed. Both still need the outing. Energy on both cards is 2.",
    ],
    chooseA: [
      "You want a slightly sturdier lap dog that is usually fine with gentle children.",
      "You will keep a short face cool and the eyes clear of hair.",
      "You can brush daily or keep a groomer, and you will not treat low shedding as an allergy promise.",
    ],
    chooseB: [
      "You want a tiny white companion in a mostly adult household.",
      "You can handle a dog under 7 pounds without rough play or careless pickup.",
      "You will brush a coat that tangles, and you will watch the gaps a small dog can slip through.",
    ],
    related: [
      "cavalier-king-charles-spaniel-vs-bichon-frise",
      "french-bulldog-vs-pug",
      "cavapoo-vs-cockapoo",
    ],
  },
  {
    slug: "great-dane-vs-great-pyrenees",
    a: "great-dane",
    b: "great-pyrenees",
    title: "Great Dane vs. Great Pyrenees",
    description:
      "Great Dane vs. Great Pyrenees: size, coat, lifespan, barking, and which giant dog fits a home with room.",
    cardBlurb: "Two giants. One is a short-coated companion. The other is a night-barking guardian.",
    verdict:
      "Both are giant dogs that need room, a strong handler, and a budget that matches the body. A Great Dane is often the gentler, shorter-coated couch dog, with a shorter published lifespan and a real bloat risk. A Great Pyrenees is a livestock guardian: calm with its people, loud at night, and wearing a heavy coat. Neither is an apartment dog.",
    temperament: [
      "Many Great Danes are patient with children and silly rather than sharp. The size is still the whole story. A lean-in hello knocks a child over. They want to be on the couch, and the couch was not built for them. Left alone, a young Dane can eat a wall.",
      "A Great Pyrenees is often gentle with the family it knows, including children who do not climb a dog this size. They are not a retriever waiting for the next instruction. A Pyr patrols, and a lot of them bark while they do it, including at night.",
      "A shared wall is a poor fit for a Pyr. A Dane needs a house with room, a car that can carry them, and a family that will train a dog this strong.",
    ],
    grooming: [
      "A Dane's coat is short. A weekly brush and a towel after a wet walk cover it. Shedding is moderate. Drool depends on the dog and is not rare. Grooming on the card is 2.",
      "A Pyr's coat is double: long outer hair and a dense undercoat that lets go in handfuls. Brush several times a week, and every day during a blow. Do not shave it for summer. Shedding is heavy. Grooming on the card is 4.",
      "The Dane is the easier coat. The Pyr is the hair project. Both still cost more in food, beds, and medicine than the brush.",
    ],
    exercise: [
      "A Dane needs a daily walk and does not need to be run into the ground, especially while growing. Energy on the card is 3. Learn the signs of bloat, and skip hard exercise right around meals.",
      "A Pyr's ordinary day is a walk and a yard to watch. Energy on the card is 3. They are not built to run beside a bicycle for miles. Skip the outing and they still have the night shift.",
      "Heat is a limit for the Pyr's mountain coat. A growing puppy of either breed should not be asked to jog.",
    ],
    chooseA: [
      "You want a giant companion with a short coat and you can live with a published lifespan of about 7 to 10 years.",
      "You have room, a suitable car, and a plan for bloat.",
      "You will train a dog that stays clumsy for a long time.",
    ],
    chooseB: [
      "You want a calm guardian and you can live with night barking.",
      "You have a fence that holds an independent dog, and neighbors who will not share a thin wall.",
      "You will brush a heavy coat and you will not shave it for summer.",
    ],
    related: [
      "bernese-mountain-dog-vs-golden-retriever",
      "siberian-husky-vs-alaskan-malamute",
      "german-shepherd-vs-rottweiler",
    ],
  },
  {
    slug: "poodle-vs-goldendoodle",
    a: "poodle",
    b: "goldendoodle",
    title: "Poodle vs. Goldendoodle",
    description:
      "Standard Poodle vs. Goldendoodle: size, coat, shedding, grooming, and which curly dog fits your home.",
    cardBlurb: "A kennel-club water dog and a Golden-Poodle mix. The coat work is similar. The paperwork is not.",
    verdict:
      "Both are bright, people-focused dogs with coats that mat if you skip them, and neither is hypoallergenic. A Standard Poodle is an AKC breed with a more predictable outline and a coat that usually sheds little. A Goldendoodle is a mixed breed: friendly, variable, and not a guarantee of low shedding. If you want the Poodle, get a Poodle. If you want the mix, meet the adult coat.",
    temperament: [
      "A Standard Poodle is often good with children who are not allowed to treat a 50-pound dog like a stuffed toy. They want to be with people and they notice everything, which can mean barking at the hallway. A bored Poodle is inventive.",
      "A Goldendoodle is often soft with people and patient with children who do not climb a large dog. They want to be in the room. A harsh tone lands hard. Size depends on which Poodle was used. The card is the standard, about 50 to 90 pounds.",
      "Both are built to learn. The Poodle is the recognized breed. The Goldendoodle is not, and littermates do not have to match.",
    ],
    grooming: [
      "A Poodle coat sheds less than a retriever's. The curls mat down to the skin if you skip them. Brush several times a week and keep a clip on a schedule. Grooming on the card is 5. Shedding is low.",
      "A Goldendoodle coat can be curls, waves, or closer to a Golden's feathering. Grooming on the card is 5. Shedding is listed as low, and a first cross can still shed plenty. No generation is hypoallergenic.",
      "The grooming bill is similar. The honest difference is predictability. A Poodle's coat is the breed. A Goldendoodle's coat is a range.",
    ],
    exercise: [
      "A Standard needs a real outing most days: a walk, some training, maybe a retrieve. Energy on the card is 4.",
      "A standard Goldendoodle wants the same kind of day. A mini needs less distance and the same attention. Energy on the card is 4.",
      "Short, cheerful lessons go further than repeating a command after either dog has checked out. Leave either one alone with no job and you may not like the job it picks.",
    ],
    chooseA: [
      "You want an AKC breed with a curly coat that usually sheds little, and you will do the grooming.",
      "You want a more predictable size and outline than a mixed breed usually gives.",
      "You will ask about hips, eyes, sebaceous adenitis, and bloat in the Standard.",
    ],
    chooseB: [
      "You want the Golden-Poodle mix and you will ask which Poodle size was used.",
      "You can live with a coat that may shed more than the listing, and you will still groom it.",
      "You understand a mixed breed is not AKC-recognized, and low shedding is not a promise.",
    ],
    related: [
      "goldendoodle-vs-labradoodle",
      "golden-retriever-vs-labrador-retriever",
      "cavapoo-vs-cockapoo",
    ],
  },
];

const TRAINABILITY: Record<string, string> = {
  "golden-retriever": "Eager with short, cheerful lessons. Can be slow to mature.",
  "labrador-retriever": "Food-motivated and usually eager to please.",
  goldendoodle: "Bright. Short, cheerful lessons work better than repetition.",
  labradoodle: "Smart and busy. Learns well when the day has a job in it.",
  "french-bulldog": "Often stubborn. Short lessons beat a long argument.",
  pug: "Stubborn about training. Keep sessions short and cheerful.",
  "german-shepherd": "Trainable when instructions are clear and kind.",
  rottweiler: "Needs a person who will train and socialize on purpose.",
  "bernese-mountain-dog": "Willing, and strong enough that manners have to come early.",
  beagle: "Learns when treats beat the smell. Recall is the weak point.",
  dachshund: "Devoted and stubborn. Short sessions beat a lecture.",
  cavapoo: "Likes short training games, then a return to the cushion.",
  cockapoo: "Merry learner. Keep lessons short and the tone light.",
  "cavalier-king-charles-spaniel": "Willing companion. Not a sport dog, and still needs manners.",
  "bichon-frise": "Sensitive to a harsh tone. House training can take patience.",
  "australian-shepherd": "Quick learner that needs a job, not just a cue.",
  "border-collie": "Brilliant and sensitive. Fair, short lessons work.",
  "siberian-husky": "Friendly, independent, and unreliable about recall.",
  "alaskan-malamute": "Independent. Strength makes early leash manners essential.",
  boxer: "Bright and playful. Needs training as much as exercise.",
  "doberman-pinscher": "Trainable, and not a first dog. Socializing is the work.",
  "pembroke-welsh-corgi": "Work-minded. Needs a job besides managing the household.",
  "shih-tzu": "Mildly stubborn. A routine beats a debate.",
  maltese: "Needs manners. House training takes patience.",
  "great-dane": "Dependent and slow to finish growing up. Train the adult body early.",
  "great-pyrenees": "Independent guardian. Not a retriever waiting for the next cue.",
  poodle: "Smart and trainable. Short lessons with a cheerful tone.",
};

export function comparisonHref(slug: string): string {
  return pageHref(`/compare/${slug}`);
}

export function comparisonBySlug(slug: string): BreedComparison | undefined {
  return COMPARISONS.find((item) => item.slug === slug);
}

export function comparisonsForBreed(breedId: string): BreedComparison[] {
  return COMPARISONS.filter((item) => item.a === breedId || item.b === breedId);
}

export function relatedComparisons(comparison: BreedComparison): BreedComparison[] {
  return comparison.related
    .map((slug) => comparisonBySlug(slug))
    .filter((item): item is BreedComparison => Boolean(item));
}

export function trainabilityLabel(breedId: string): string {
  return TRAINABILITY[breedId] ?? "See the breed page for how this dog usually learns.";
}

/** Same apartment rule the Breed Finder uses: large size or energy 5 is a tight fit. */
export function apartmentFitLabel(size: string, energy: number): string {
  if (size === "large" || energy >= 5) return "Tight fit in an apartment";
  if (size === "small" && energy <= 2) return "Often workable in an apartment";
  return "Possible with walks and a noise plan";
}

export function assertComparisonCatalog(breedIds: Set<string>): void {
  const slugs = new Set<string>();
  for (const item of COMPARISONS) {
    if (slugs.has(item.slug)) {
      throw new Error(`Duplicate comparison slug: ${item.slug}`);
    }
    slugs.add(item.slug);
    if (item.a === item.b) {
      throw new Error(`${item.slug} compares a breed with itself.`);
    }
    if (!breedIds.has(item.a) || !breedIds.has(item.b)) {
      throw new Error(
        `${item.slug} names a breed that is not in the collection: ${item.a} vs ${item.b}.`,
      );
    }
    for (const related of item.related) {
      if (!COMPARISONS.some((other) => other.slug === related)) {
        throw new Error(`${item.slug} links to missing comparison ${related}.`);
      }
    }
  }
  if (COMPARISONS.length !== 15) {
    throw new Error(`Expected 15 comparison pages, found ${COMPARISONS.length}.`);
  }
}
