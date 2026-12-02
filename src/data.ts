export type Topic = {
  id: string
  title: string
  source: string
  coverage: 'before' | 'after' | 'included'
}

export type Course = {
  id: string
  code: string
  name: string
  shortName: string
  examDate: string
  examTime: string
  accent: string
  coverageLabel: string
  topics: Topic[]
}

const cs373Folder = 'Fall 2026 CS 37300 - Merge - 1212026 - 623 PM'
const cs381Folder = 'Fall 2026 CS 38100 - Merge - 1212026 - 638 PM'
const ma425Folder = 'Fall 2026 MA 4250052500-002 LEC - Merge - 1212026 - 633 PM'
const stat417Folder = 'Fall 2026 STAT 417 (003004) - Merge - 1212026 - 624 PM'

const topic = (
  id: string,
  title: string,
  source: string,
  coverage: Topic['coverage'] = 'included',
): Topic => ({ id, title, source, coverage })

export const courses: Course[] = [
  {
    id: 'ma425',
    code: 'MA 425',
    name: 'Complex Analysis',
    shortName: 'Complex analysis',
    examDate: '2026-12-15',
    examTime: '8:00–10:00 AM',
    accent: '#59436f',
    coverageLabel: 'Lectures 6–12',
    topics: [
      topic('ma6', 'Complex integrals & contour deformation', `${ma425Folder}/lecture6.pdf`),
      topic('ma7', 'Cauchy’s integral formula', `${ma425Folder}/lecture7.pdf`),
      topic('ma8', 'Mean value property & maximum modulus', `${ma425Folder}/lecture8.pdf`),
      topic('ma9', 'Singularities of complex functions', `${ma425Folder}/lecture9.pdf`),
      topic('ma10', 'Taylor series for complex functions', `${ma425Folder}/lecture10.pdf`),
      topic('ma11', 'Laurent series for complex functions', `${ma425Folder}/lecture11.pdf`),
      topic('ma12', 'Residue theorem', `${ma425Folder}/lecture12.pdf`),
    ],
  },
  {
    id: 'cs381',
    code: 'CS 381',
    name: 'Analysis of Algorithms',
    shortName: 'Algorithms',
    examDate: '2026-12-15',
    examTime: '10:30 AM–12:30 PM',
    accent: '#3e5576',
    coverageLabel: 'Cumulative · 40% before / 60% after midterm',
    topics: [
      topic('alg1', 'Introduction & basic concepts', `${cs381Folder}/1.Intro.and.basic.concepts.pdf`, 'before'),
      topic('alg2', 'Analyzing divide-and-conquer algorithms', `${cs381Folder}/2.Analyzing_divide_and_conquer_algos.pdf`, 'before'),
      topic('alg3', 'Master theorem', `${cs381Folder}/3.Master_theorem.pdf`, 'before'),
      topic('alg4', 'Recurrences outside the Master theorem', `${cs381Folder}/4.Outside_Master_Theorem.pdf`, 'before'),
      topic('alg5', 'Tree embedding & skyline', `${cs381Folder}/5.Divide_and_conquer_examples_embedg+skyline.pdf`, 'before'),
      topic('alg6', 'Maximum subarray', `${cs381Folder}/6.Divide_and_conquer_examples_maxsub.pdf`, 'before'),
      topic('alg7', 'Celebrity problem; computing min and max', `${cs381Folder}/7.Celebrity+MinMax.pdf`, 'before'),
      topic('alg8', 'Selection', `${cs381Folder}/8.Selection.pdf`, 'before'),
      topic('alg9', 'Computational geometry', `${cs381Folder}/9.Comp_geom.pdf`, 'before'),
      topic('alg10', 'Dynamic programming', `${cs381Folder}/10.dynamic_prog.pdf`, 'before'),
      topic('alg11', 'Algorithms on strings', `${cs381Folder}/11.Algorithms_on_strings.pdf`, 'before'),
      topic('alg12', 'Output-sensitive algorithms', `${cs381Folder}/12.Output_sensitive_algos.pdf`, 'before'),
      topic('alg13', 'Linear optimization', `${cs381Folder}/13.Linear_optimization.pdf`, 'before'),
      topic('alg14', 'Minimum spanning trees', `${cs381Folder}/Oct26_27_CS 381 Minimum Spanning Trees.pdf`, 'after'),
      topic('alg15', 'Finding a local minimum in a graph', `${cs381Folder}/Oct26_27_CS 381 Local Minimum.pdf`, 'after'),
      topic('alg16', 'Probability I: language of randomness', `${cs381Folder}/Oct28_29_CS_381_Probability.pdf`, 'after'),
      topic('alg17', 'Probability III: waiting, existence & speed', `${cs381Folder}/Nov2_3_CS381_Probability.pdf`, 'after'),
      topic('alg18', 'Quicksort, Quickselect, Markov & local minimum', `${cs381Folder}/Nov4_5_Probability.pdf`, 'after'),
      topic('alg19', 'Probability IV: sampling & minimum cut', `${cs381Folder}/Nov9_10_CS381_Probability.pdf`, 'after'),
      topic('alg20', 'Probability V: minimum cut & satisfiability', `${cs381Folder}/Nov11_12_CS381_Probability.pdf`, 'after'),
      topic('alg21', 'Introduction to theory of computation', `${cs381Folder}/Nov16_17_CS381_Theory_of_Computation.pdf`, 'after'),
      topic('alg22', 'Theory of computation: languages & decision', `${cs381Folder}/Nov18_19_CS381_Theory_of_Computation.pdf`, 'after'),
      topic('alg23', 'The classes P and NP', `${cs381Folder}/Nov23_24_Theory_of_Computation.pdf`, 'after'),
      topic('alg24', 'Theory of computation: final lecture', `${cs381Folder}/Nov30_Dec1_CS381_Theory_of_Computation.pdf`, 'after'),
    ],
  },
  {
    id: 'stat417',
    code: 'STAT 417',
    name: 'Probability 2',
    shortName: 'Probability 2',
    examDate: '2026-12-16',
    examTime: '1:00–3:00 PM',
    accent: '#8cab8f',
    coverageLabel: 'After midterm · distribution methods onward',
    topics: [
      topic('stat5', 'Distribution-free methods', `${stat417Folder}/0005_distribution_free.pdf`, 'after'),
      topic('stat6', 'Bayesian inference I: priors & posteriors', `${stat417Folder}/006_bayes_prior_posterior.pdf`, 'after'),
      topic('stat7', 'Bayesian inference II: estimation & computation', `${stat417Folder}/006_bayes_inference.pdf`, 'after'),
      topic('stat8', 'Simple linear regression', `${stat417Folder}/08_simple_line_regression.pdf`, 'after'),
    ],
  },
  {
    id: 'cs373',
    code: 'CS 373',
    name: 'Machine Learning & Algorithms',
    shortName: 'Machine learning',
    examDate: '2026-12-17',
    examTime: '10:30 AM–12:30 PM',
    accent: '#9db7d3',
    coverageLabel: 'Cumulative · 30% before / 70% after midterm',
    topics: [
      topic('ml1', 'Course overview', `${cs373Folder}/CS373 Lecture 1.pdf`, 'before'),
      topic('ml2', 'Data mining & machine learning foundations', `${cs373Folder}/lecture 29.pdf`, 'before'),
      topic('ml3', 'Data mining & machine learning: core concepts', `${cs373Folder}/lecture3.pdf`, 'before'),
      topic('ml4', 'Hypothesis testing', `${cs373Folder}/lecture 4.pdf`, 'before'),
      topic('ml5', 'K-nearest neighbors', `${cs373Folder}/lecture 5.pdf`, 'before'),
      topic('ml6', 'Model evaluation, bias/variance & cross-validation', `${cs373Folder}/lecture 6.pdf`, 'before'),
      topic('ml7', 'Perceptron & logistic regression', `${cs373Folder}/lecture 7.pdf`, 'before'),
      topic('ml8', 'Linear models for regression I', `${cs373Folder}/lecture 8.pdf`, 'before'),
      topic('ml9', 'Linear models for regression II', `${cs373Folder}/lecture 9.pdf`, 'before'),
      topic('ml10', 'Naïve Bayes', `${cs373Folder}/lecture 10.pdf`, 'before'),
      topic('ml11', 'Decision trees I', `${cs373Folder}/lecture 11.pdf`, 'before'),
      topic('ml12', 'Decision trees II', `${cs373Folder}/lecture 12.pdf`, 'before'),
      topic('ml13', 'Support vector machines', `${cs373Folder}/lecture 13.pdf`, 'before'),
      topic('ml14', 'Maximum likelihood & maximum a posteriori', `${cs373Folder}/lecture 14.pdf`, 'before'),
      topic('ml15', 'Expectation maximization', `${cs373Folder}/lecture 15.pdf`, 'before'),
      topic('ml16', 'Causality', `${cs373Folder}/lecture 16.pdf`, 'before'),
      topic('ml17', 'Gradient descent I', `${cs373Folder}/lecture 17.pdf`, 'after'),
      topic('ml18', 'Gradient descent II', `${cs373Folder}/lecture 18.pdf`, 'after'),
      topic('ml19', 'Introduction to neural networks', `${cs373Folder}/lecture 191.pdf`, 'after'),
      topic('ml20', 'Backpropagation I', `${cs373Folder}/lecture 20.pdf`, 'after'),
      topic('ml21', 'Backpropagation II', `${cs373Folder}/lecture 21.pdf`, 'after'),
      topic('ml22', 'Convolutional neural networks I', `${cs373Folder}/lecture 22.pdf`, 'after'),
      topic('ml23', 'Convolutional neural networks II', `${cs373Folder}/lecture 23.pdf`, 'after'),
      topic('ml24', 'Graph neural networks', `${cs373Folder}/lecture 341.pdf`, 'after'),
      topic('ml25', 'Transformers & sequence representations', `${cs373Folder}/lecture 25.pdf`, 'after'),
      topic('ml26', 'Interpretability', `${cs373Folder}/lecture 261.pdf`, 'after'),
      topic('ml27', 'Ensemble methods', `${cs373Folder}/lecture 271.pdf`, 'after'),
      topic('ml28', 'Ensemble methods: boosting', `${cs373Folder}/lecture 28.pdf`, 'after'),
      topic('ml29', 'Evaluation: overview', `${cs373Folder}/lecture29.pdf`, 'after'),
      topic('ml30', 'Evaluation metrics', `${cs373Folder}/lecture30.pdf`, 'after'),
      topic('ml31', 'Evaluation robustness', `${cs373Folder}/lecture31.pdf`, 'after'),
      topic('ml32', 'Exploratory data analysis, PCA & ICA', `${cs373Folder}/lecture.pdf`, 'after'),
      topic('ml33', 'Dimensionality reduction', `${cs373Folder}/Lecture 331.pdf`, 'after'),
      topic('ml34', 'Clustering I', `${cs373Folder}/34.pdf`, 'after'),
      topic('ml35', 'Clustering II', `${cs373Folder}/lecture 35.pdf`, 'after'),
      topic('ml36', 'Large language model training', `${cs373Folder}/lecture 36.pdf`, 'after'),
    ],
  },
]

export const startDate = '2026-12-01'
export const lastStudyDate = '2026-12-16'
export const examDates = ['2026-12-15', '2026-12-16', '2026-12-17']

export type StudyTask = {
  id: string
  date: string
  courseId: string
  topicId: string
  topicTitle: string
  kind: 'review' | 'practice'
  duration: number
  source: string
}

const daysBetween = (start: string, end: string) => {
  const startUtc = Date.parse(`${start}T00:00:00Z`)
  const endUtc = Date.parse(`${end}T00:00:00Z`)
  return Math.round((endUtc - startUtc) / 86_400_000)
}

const addDays = (date: string, days: number) => {
  const value = new Date(`${date}T00:00:00Z`)
  value.setUTCDate(value.getUTCDate() + days)
  return value.toISOString().slice(0, 10)
}

const cumulativeCourses = courses.filter((course) =>
  course.topics.some((item) => item.coverage === 'before')
  && course.topics.some((item) => item.coverage === 'after'))
const globalPostMidtermDays = Math.max(...cumulativeCourses.map((course) => {
  const postMidtermCount = course.topics.filter((item) => item.coverage === 'after').length
  const daysAvailable = daysBetween(startDate, course.examDate)
  return Math.round(daysAvailable * postMidtermCount / course.topics.length)
}))

export const studyTasks: StudyTask[] = courses.flatMap((course) => {
  const daysAvailable = daysBetween(startDate, course.examDate)
  const postMidtermTopics = course.topics.filter((item) => item.coverage === 'after')
  const preMidtermTopics = course.topics.filter((item) => item.coverage === 'before')
  const hasMidtermCutoff = postMidtermTopics.length > 0 && preMidtermTopics.length > 0
  const phases = hasMidtermCutoff
    ? [postMidtermTopics, preMidtermTopics]
    : [course.topics]
  let phaseStart = 0

  return phases.flatMap((phaseTopics, phaseIndex) => {
    const phaseDays = hasMidtermCutoff
      ? phaseIndex === 0 ? globalPostMidtermDays : daysAvailable - globalPostMidtermDays
      : daysAvailable
    const interval = phaseDays / phaseTopics.length
    const phaseTasks = phaseTopics.flatMap((item, index) => {
      const reviewOffset = phaseStart + Math.floor(index * interval)
      const practiceOffset = phaseStart + Math.min(
        phaseDays - 1,
        Math.floor(index * interval) + Math.max(1, Math.round(interval * 0.48)),
      )
      const postMidterm = item.coverage === 'after'

      return [
        {
          id: `${course.id}-${item.id}-review`,
          date: addDays(startDate, reviewOffset),
          courseId: course.id,
          topicId: item.id,
          topicTitle: item.title,
          kind: 'review' as const,
          duration: postMidterm ? 35 : 25,
          source: item.source,
        },
        {
          id: `${course.id}-${item.id}-practice`,
          date: addDays(startDate, practiceOffset),
          courseId: course.id,
          topicId: item.id,
          topicTitle: item.title,
          kind: 'practice' as const,
          duration: postMidterm ? 30 : 20,
          source: item.source,
        },
      ]
    })

    phaseStart += phaseDays
    return phaseTasks
  })
})

export const getStudyDays = () => {
  const count = daysBetween(startDate, lastStudyDate) + 1
  return Array.from({ length: count }, (_, index) => addDays(startDate, index))
}

export const formatDay = (date: string, options: Intl.DateTimeFormatOptions = {}) =>
  new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    ...options,
  }).format(new Date(`${date}T12:00:00Z`))

export const formatMinutes = (minutes: number) =>
  minutes >= 60 ? `${Math.floor(minutes / 60)}h ${minutes % 60 ? `${minutes % 60}m` : ''}`.trim() : `${minutes} min`

export const getCourse = (courseId: string) => courses.find((course) => course.id === courseId)!
