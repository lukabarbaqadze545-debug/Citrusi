type CitrusQuiz = 'music' | 'film'
type FilmRole = 'detective' | 'traveler' | 'star' | 'storyteller'

const musicQuestions = [
  { question: 'რას ნიშნავს BPM მუსიკაში?', choices: ['დარტყმებს წუთში', 'სიმღერის ხანგრძლივობას', 'ხმების რაოდენობას'], correct: 0, info: 'BPM ტემპს ზომავს წუთში დარტყმების რაოდენობით.' },
  { question: 'რას ვუწოდებთ ორი შემსრულებლის ერთობლივ შესრულებას?', choices: ['სოლოს', 'ტრიოს', 'დუეტს'], correct: 2, info: 'დუეტი ორი მომღერლის ან ორი ინსტრუმენტალისტის შესრულებაა.' },
  { question: 'რომელი ხელსაწყო გვეხმარება თანაბარი ტემპის შენარჩუნებაში?', choices: ['მიკროფონი', 'მეტრონომი', 'გამაძლიერებელი'], correct: 1, info: 'მეტრონომი არჩეულ ტემპში თანაბარ დარტყმებს გამოსცემს.' },
  { question: 'რას ვუწოდებთ ფილმში გამოყენებული მუსიკის ერთობლიობას?', choices: ['საუნდტრეკს', 'მისამღერს', 'იმპროვიზაციას'], correct: 0, info: 'საუნდტრეკში შეიძლება მოხვდეს ფილმისთვის დაწერილი და უკვე არსებული მუსიკა.' },
  { question: 'რომელი წყვილი აღწერს დაბალი და მაღალი რეგისტრის ხმებს?', choices: ['ტემპი და პაუზა', 'დუეტი და ტრიო', 'ბასი და სოპრანო'], correct: 2, info: 'ბასი დაბალ, სოპრანო კი მაღალ ხმოვან რეგისტრს აღნიშნავს.' }
]
const filmQuestions: { question: string; choices: [string, FilmRole][] }[] = [
  { question: 'შენი ფილმი ძველი კინოთეატრის კართან იწყება. რას აკეთებ?', choices: [
    ['კარზე უცნაურ წარწერას ვაკვირდები', 'detective'],
    ['კარს ვაღებ და უცნობ დარბაზში შევდივარ', 'traveler'],
    ['ფოიეში ყველას ვუხმობ და ერთად შევდივართ', 'star'],
    ['ვჩერდები და ამ ადგილის ამბავს წარმოვიდგენ', 'storyteller']
  ] },
  { question: 'ჯიბეში მხოლოდ ერთი ნივთის ადგილი გაქვს. რას წაიღებ?', choices: [
    ['რუკას, რომელზეც ერთი გზა აკლია', 'traveler'],
    ['პატარა რვეულს დაუმთავრებელი ამბებით', 'storyteller'],
    ['უცნობ გასაღებს ნომრიანი იარლიყით', 'detective'],
    ['ჯიბის ფარანს სცენის გასანათებლად', 'star']
  ] },
  { question: 'რა უნდა ჟღერდეს შენს პირველ კადრში?', choices: [
    ['ენერგიული სიმღერა, რომელსაც მთელი ოთახი აჰყვება', 'star'],
    ['ჩუმი ფორტეპიანო და ფანჯარაზე წვიმა', 'storyteller'],
    ['მოკლე ბასი და გაურკვეველი ნაბიჯები', 'detective'],
    ['გზის ხმები და მზარდი რიტმი', 'traveler']
  ] },
  { question: 'გადამწყვეტ მომენტში შენი გმირი როგორ იქცევა?', choices: [
    ['ყველასგან გამორჩენილ მინიშნებას აერთიანებს', 'detective'],
    ['მეგობარს ბოლომდე უსმენს', 'storyteller'],
    ['უცნობ მარშრუტს ირჩევს', 'traveler'],
    ['გუნდის წინ დგება და მოქმედებას იწყებს', 'star']
  ] },
  { question: 'როგორ დასრულდება ფილმი?', choices: [
    ['გმირი ძველ ამბავს ახალ დასასრულს უწერს', 'storyteller'],
    ['ბოლო მინიშნება ყველაფერს თავის ადგილზე სვამს', 'detective'],
    ['სინათლე ინთება და მთელი დარბაზი ტაშს უკრავს', 'star'],
    ['ახალი გზა იწყება და ტიტრები მოძრაობაში ჩნდება', 'traveler']
  ] }
]
const filmRoles: Record<FilmRole, { name: string; text: string }> = {
  detective: { name: 'დეტალების დეტექტივი', text: 'კადრის კიდეზეც ამჩნევ იმას, რაც სხვებს გამოეპარათ. შენი გმირი პასუხს პოულობს მაშინ, როცა ყველა ყურადღებას სხვა მხარეს აქცევს.' },
  traveler: { name: 'დაუგეგმავი მოგზაური', text: 'შენს ფილმში ყველაზე კარგი ეპიზოდი გადახვევის შემდეგ იწყება. შენი გმირი უცნობ გზას ირჩევს და იქ აღმოაჩენს მთავარ ამბავს.' },
  star: { name: 'სცენის ვარსკვლავი', text: 'შენს გმირს შეუძლია ოთახის განწყობა ერთი იდეით შეცვალოს. ფინალურ სცენაში სხვებსაც აძლევს შანსს, ყურადღების ცენტრში აღმოჩნდნენ.' },
  storyteller: { name: 'ჩუმი მთხრობელი', text: 'შენი გმირი დიდ ამბავს პატარა დეტალში პოულობს. როცა ყველა წავა, სწორედ შენ გახსოვს ის ერთი ფრაზა, რომელმაც სცენა შეცვალა.' }
}
const citrusQuizCards: Record<CitrusQuiz, { name: string; kind: string; intro: string; image: string }> = {
  music: { name: 'რამდენად კარგად იცნობ მუსიკას?', kind: 'ცოდნის ტესტი', intro: 'ტემპიდან საუნდტრეკამდე. შეამოწმე, რას იცნობ იმ მუსიკიდან, რომელსაც ყოველდღე უსმენ.', image: 'citrus' },
  film: { name: 'რომელი ფილმის პერსონაჟი ხარ?', kind: 'გასართობი ქვიზი', intro: 'აირჩიე გზა, საუნდტრეკი და ფინალი. შენი პასუხები გამოგონილ კინოპერსონაჟს შექმნის.', image: 'citrus-cinema' }
}
let citrusQuizAttempt: { id: CitrusQuiz; step: number; answers: number[] } | undefined

const citrusQuizButton = (id: CitrusQuiz, label: string) => `<button class="button primary citrus-quiz-start" type="button" data-citrus-quiz="${id}"><i class="citrus-slice" aria-hidden="true"></i> ${label}</button>`
const quizQuestions = (id: CitrusQuiz) => id === 'music' ? musicQuestions : filmQuestions
function citrusQuizGallery() {
  return `<div class="citrus-quiz-gallery">${(['music', 'film'] as const).map(id => {
    const card = citrusQuizCards[id]
    return `<article class="citrus-quiz-card"><img src="${image(card.image)}" alt="" width="640" height="280" loading="lazy">
      <div class="citrus-quiz-copy"><div class="eyebrow">${card.kind} · ${quizQuestions(id).length} კითხვა</div>
      <h3>${card.name}</h3><p>${card.intro}</p>${citrusQuizButton(id, 'ტესტის დაწყება')}</div></article>`
  }).join('')}</div>`
}
function startCitrusQuiz(id: CitrusQuiz) {
  citrusQuizAttempt = { id, step: 0, answers: [] }
  showCitrusQuestion()
}
function showCitrusQuestion() {
  const attempt = citrusQuizAttempt
  if (!attempt) return
  const { id, step, answers } = attempt
  const count = quizQuestions(id).length
  const card = citrusQuizCards[id]
  const question = id === 'music' ? musicQuestions[step].question : filmQuestions[step].question
  const choices = id === 'music' ? musicQuestions[step].choices : filmQuestions[step].choices.map(([label]) => label)
  openModal(`<div class="modal-head citrus-quiz-head">${modalClose()}
      <span class="eyebrow">${card.kind}</span><h2 id="modal-title" tabindex="-1">${card.name}</h2>
      <div class="citrus-quiz-progress"><span>კითხვა ${step + 1} / ${count}</span><progress aria-label="ქვიზის პროგრესი" value="${step + 1}" max="${count}"></progress></div></div>
    <form id="citrus-quiz-step" class="citrus-quiz-flow">
      <fieldset><legend>${question}</legend>
      ${choices.map((choice, index) => `<label><input type="radio" name="choice" value="${index}" ${answers[step] === index ? 'checked' : ''} required><span>${choice}</span></label>`).join('')}
      </fieldset><div class="form-end">
        ${step > 0 ? '<button class="button button-outline" type="button" data-citrus-quiz-back>წინა კითხვა</button>' : ''}
        <button class="button primary" type="submit">${step + 1 === count ? 'შედეგის ნახვა' : 'შემდეგი კითხვა'} ${icon('arrows', 16)}</button>
      </div>
    </form>`)
  modal.querySelector<HTMLElement>('#modal-title')?.focus()
}
function previousCitrusQuestion() {
  if (!citrusQuizAttempt || citrusQuizAttempt.step === 0) return
  const choice = modal.querySelector<HTMLInputElement>('#citrus-quiz-step input:checked')
  if (choice) citrusQuizAttempt.answers[citrusQuizAttempt.step] = Number(choice.value)
  citrusQuizAttempt.step--
  showCitrusQuestion()
}
function submitCitrusQuestion(form: HTMLFormElement) {
  const attempt = citrusQuizAttempt
  const value = new FormData(form).get('choice')
  if (!attempt || typeof value !== 'string' || !/^[0-3]$/.test(value)) return
  const answer = Number(value)
  const max = quizQuestions(attempt.id)[attempt.step].choices.length
  if (answer >= max) return
  attempt.answers[attempt.step] = answer
  if (attempt.step + 1 < quizQuestions(attempt.id).length) {
    attempt.step++
    showCitrusQuestion()
  } else {
    recordActivity('citrus', entry => { entry.quiz ??= 0 })
    showCitrusResult(attempt.id, attempt.answers)
  }
}
function showCitrusResult(id: CitrusQuiz, answers: number[]) {
  const card = citrusQuizCards[id]
  let headline: string
  let copy: string
  if (id === 'music') {
    const score = musicQuestions.filter((question, index) => question.correct === answers[index]).length
    headline = `${score} / ${musicQuestions.length} სწორი პასუხი`
    copy = `<details class="citrus-quiz-review"><summary>პასუხების ნახვა</summary><ol>${musicQuestions.map((question, index) => `<li><strong>${answers[index] === question.correct ? 'სწორია' : 'სწორი პასუხი'} · ${question.choices[question.correct]}</strong><p>${question.info}</p></li>`).join('')}</ol></details>`
  } else {
    const votes = answers.map((answer, index) => filmQuestions[index].choices[answer][1])
    const counts = new Map<FilmRole, number>()
    for (const role of votes) counts.set(role, (counts.get(role) ?? 0) + 1)
    const winner = [...counts].sort((a, b) => b[1] - a[1])[0][0]
    headline = filmRoles[winner].name
    copy = `<p>${filmRoles[winner].text}</p>`
  }
  openModal(`<div class="modal-head citrus-quiz-head">${modalClose()}
    <span class="eyebrow">${card.kind} · შედეგი</span><h2 tabindex="-1" id="modal-title">${headline}</h2></div>
    <div class="citrus-quiz-flow citrus-quiz-result">${copy}
    <div class="form-end">${citrusQuizButton(id, 'ხელახლა დაწყება')}<button type="button" class="button button-outline" data-close>დასრულება</button></div></div>`)
  modal.querySelector<HTMLElement>('#modal-title')?.focus()
}
