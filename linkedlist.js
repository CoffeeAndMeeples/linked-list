//create LinkedList class which will represent the full list
class LinkedList {
    constructor() {
        this.nodes = [];
    }
    //create append(value) function that adds a new node containing value to the end of the list.
    append(value) {
        this.nodes.push(value);
        value.nextNode = null;
        //set the preivious final node's pointer
        if(this.nodes.length > 1) {
            this.nodes[this.nodes.length - 2].nextNode = value;
        }   
    }
    //create prepend(value) function adds a new node containing value to the start of the list.
    prepend(value) {
        this.nodes.unshift(value);
        value.nextNode = this.nodes[1];
    }

    //create size() function that returns the total number of nodes in the list
    size() {
        return this.nodes.length;
    }

    //create head() function that should return the value of the first node.
    //if the list is empty, it should return undefined
    head() {
        if (this.nodes.length === 0) {
            return undefined;
        }
        else {
            return this.nodes[0].value;
        }
    }

    //create tail() function that should return the value of the final node in the list.
    //if the list is empty, it should return undefined
    tail() {
        if (this.nodes.length === 0) {
            return undefined;
        }
        else {
            return this.nodes[this.nodes.length - 1].value;
        }
    }

    //create at(index) function that returns the value of the node at the given index.
    //if no node exists there, return undefined
    at(index) {
        if (this.nodes.length <= index) {
            return undefined;
        }
        else {
        return this.nodes[index].value;
        }
    }

    // create pop() function that removes the head node from the list and returns it's value
    // if used on an empty list, it should return undefined instead
    pop() {
        if (this.nodes.length === 0) {
            return undefined;
        }
        else {
            return this.nodes.shift().value;
        }
    }

    // create contains(value) function that returns true if the passed in value
    //is in the list, otherwise retruns false
    contains(value) {
        for (let node of this.nodes) {
            if (node.value === value) {
                return true;
            }
        }
        return false;

    }

    //create findIndex(value) that returns the index of the node containing the given value.
    //if the value can't be found in the list, it should return -1.
    //if more than one node has a value matching the given value,
    //it should return the index of the first node matching value
    findIndex(value) {
        if (!this.contains(value)) {
            return -1;
        }
        else {
            for (let node of this.nodes) {
                if (node.value === value) {
                    return this.nodes.indexOf(node);
                }
            }
        }
    }

    //create toString() function that represenst the LinkedList objects as strings, so they can 
    //be printed out and previewed in the console.
    //if the list is empty, it should return an empty string.
    //The format should be: 
    //( value ) -> ( value ) -> ( value ) -> null
    toString() {
        if (this.size === 0) {
            return "";
        }
        else {
            let stringToPrint = "";
            for (let i = 0; i < this.nodes.length; i++) {
                if (i < this.nodes.length - 1){
                    stringToPrint += "( " + this.nodes[i].value + " ) -> ";
                }
                else {
                    stringToPrint += "( " + this.nodes[i].value + " ) -> null";
                }
            }
            return stringToPrint;
        }
    }
    // create insertAt(index, ...values) function tha inserts new nodes with
    // the given values at index-if out of bounds throw RangeError

    //create a removeAt(index) that removes the node at the given index
    //if out of bounds throw RangeError
    
}
//create Node class conaining a value property, nextNode property
//and set both as null by default

class Node {
    //set the default values to null
    value = null
    nextNode = null;
    //assign values if given by user
    constructor(value, nextNode) {
        if (value) {
            this.value = value;
        }
        if (nextNode) {
            this.nextNode = nextNode;
        }
    }
}

myList = new LinkedList();
myNode = new Node("first node");
secondNode = new Node("second node");
newFirst = new Node("new first node");
myList.append(myNode);
myList.append(secondNode);
myList.prepend(newFirst);
console.log(myList);
console.log(myList.size());
console.log(myList.head());
console.log(myList.tail());
console.log(myList.at(4));
console.log(myList.pop());
console.log(myList.size());
console.log(myList.head());
console.log(myList.contains("first node"));
console.log(myList.contains("nothing"));
console.log(myList.findIndex("second node"));
console.log(myList.findIndex("nothing"));
myList.prepend(newFirst);
console.log (myList.toString());