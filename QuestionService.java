import java.util.Scanner;

public class QuestionService {
    Question[] questions=new Question[5]; //array of quesstion
    String selection[]=new String[5];

    public QuestionService(){
        questions[0] = new Question(0,"Which data structure uses FIFO principle?","Stack","Queue","Tree","Graph","Queue");

questions[1] = new Question(1,"Which sorting algorithm has the best average time complexity?","Bubble Sort","Selection Sort","Merge Sort","Insertion Sort","Merge Sort");

questions[2] = new Question(2,"Which keyword is used to inherit a class in Java?","this","super","extends","implements","extends");

questions[3] = new Question(3,"Which data structure is used for recursion?","Queue","Array","Stack","Linked List","Stack");

questions[4] = new Question(4,"Which traversal method uses a queue internally?","DFS","Inorder","Postorder","BFS","BFS");
    }
    public void playquiz(){
        int i=0;
        for(Question q: questions){
       System.out.println("Question no :" +  q.getId());
       System.out.println(q.getQuestion());
       System.out.println(q.getOpt1());
       System.out.println(q.getOpt2());
       System.out.println(q.getOpt3());
       System.out.println(q.getOpt4());
       Scanner sc= new Scanner(System.in);
       selection[i]=sc.nextLine();
       i++;
    }
    for(String s:selection){
        System.out.println(s);
    }
    
}
public void printscore(){
    int score=0;
    for(int i=0;i<questions.length;i++){
        Question que=questions[i];
     String actualAnswer=que.getAnswer();
      String userAnswer=selection[i];
      
      if(actualAnswer.equals(userAnswer)){score++;}
    }
    System.out.println("Your Score is:" + score);
}
}