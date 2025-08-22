export interface Solution {
  initial_thoughts: string[]
  thought_steps: string[]
  description: string
  code: string
}

export interface MCQSolution {
  question: string
  options: string[]
  correct_answer: string
  explanation: string
  reasoning: string[]
}

export interface SolutionsResponse {
  [key: string]: Solution
}

export interface MCQResponse {
  mcq_solution: MCQSolution
}

export interface ProblemStatementData {
  problem_statement: string
  problem_type?: "coding" | "mcq"
  input_format?: {
    description: string
    parameters: any[]
  }
  output_format?: {
    description: string
    type: string
    subtype: string
  }
  complexity?: {
    time: string
    space: string
  }
  test_cases?: any[]
  validation_type?: string
  difficulty?: string
  // MCQ specific fields
  options?: string[]
  mcq_type?: "single" | "multiple"
}
