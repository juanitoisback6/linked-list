class Node {
  constructor(value){
    this.value=value;
    this.next= null;
  }
}

class LinkedList {
  
  constructor(){
    this.head=null;
  }
  
  append(value){
    
    const newNode = new Node(value);
    
    if(this.head === null){
      this.head = newNode;
      return;
    }
    
    
    let current = this.head;
    
    while(this.head !== null){
      
    }
    
  }
  
  
}




