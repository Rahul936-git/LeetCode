const teater={
  
  "title": "Add Two Numbers",
  "description": "Write a program that takes two integers as input and returns their sum.",
  "difficulty": "easy",
  "tags": "array",
  "visibleTestCases": [
    {
      "input": "2 3",
      "output": "5",
      "explanation": "2 + 3 equals 5"
    }
  ],
  "hiddenTestCases": [
    {
      "input": "100 200", 
      "output": "300"
    }
  ],
  "startCode": [
    {
      "language": "C++",
      "initialCode": "#include <iostream>\nusing namespace std;\nint main() {\n  // your code here\n}"
    },
    {
      "language": "Java",
      "initialCode": "import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    // your code here\n  }\n}"
    },
    {
      "language": "JavaScript",
      "initialCode": "const readline = require('readline');\n// your code here"
    }
  ],
  "referenceSolution": [
    {
      "language": "C++",
      "completeCode": "#include <iostream>\nusing namespace std;\nint main() {\n  int a, b; cin >> a >> b;\n  cout << a + b;\n  return 0;\n}"
    },
    {
      "language": "Java",
      "completeCode": "import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int a = sc.nextInt();\n    int b = sc.nextInt();\n    System.out.println(a + b);\n  }\n}"
    },
    {
      "language": "JavaScript",
      "completeCode": "const input = require('fs').readFileSync(0, 'utf-8').trim().split(/\\s+/);\nconst a = parseInt(input[0]);\nconst b = parseInt(input[1]);\nconsole.log(a + b);"
    }
  ]
}



// 


 const teater2 ={
  
  "title": "Find Maximum of Two Numbers",
  "description": "Write a program that takes two integers as input and prints the larger number.",
  "difficulty": "easy",
  "tags": "math",
  "visibleTestCases": [
    {
      "input": "7 10",
      "output": "10",
      "explanation": "Between 7 and 10, the maximum is 10"
    }
  ],
  "hiddenTestCases": [
    {
      "input": "25 12",
      "output": "25"
    }
  ],
  "startCode": [
    {
      "language": "C++",
      "initialCode": "#include <iostream>\nusing namespace std;\nint main() {\n  // your code here\n}"
    },
    {
      "language": "Java",
      "initialCode": "import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    // your code here\n  }\n}"
    },
    {
      "language": "JavaScript",
      "initialCode": "const readline = require('readline');\n// your code here"
    }
  ],
  "referenceSolution": [
    {
      "language": "C++",
      "completeCode": "#include <iostream>\nusing namespace std;\nint main() {\n  int a, b; cin >> a >> b;\n  cout << (a > b ? a : b);\n  return 0;\n}"
    },
    {
      "language": "Java",
      "completeCode": "import java.util.Scanner;\npublic class Main {\n  public static void main(String[] args) {\n    Scanner sc = new Scanner(System.in);\n    int a = sc.nextInt();\n    int b = sc.nextInt();\n    System.out.println(a > b ? a : b);\n  }\n}"
    },
    {
      "language": "JavaScript",
      "completeCode": "const input = require('fs').readFileSync(0, 'utf-8').trim().split(/\\s+/);\nconst a = parseInt(input[0]);\nconst b = parseInt(input[1]);\nconsole.log(a > b ? a : b);"
    }
  ]
}