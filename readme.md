
## Create Readme

You have to create a `Readme.md` file. and write down following questions. Dont Try to copy paste from AI Tools. Just write what you know about these. If you don't know , then search , learn , understand and then write.

### 6. Answer the following questions clearly:

1. What is the difference between **getElementById, getElementsByClassName, and querySelector / querySelectorAll**?
2. How do you **create and insert a new element into the DOM**?
3. What is **Event Bubbling** and how does it work?
4. What is **Event Delegation** in JavaScript? Why is it useful?
5. What is the difference between **preventDefault() and stopPropagation()** methods?

                       
                      //  Ans to the Question no. 01 //

getElementById : returns a single element that matches first with exact id
getElementsByClassName : gives all elements with a specific class
querySelector : returns the first element that matches a CSS selector
querySelectorAll : returns a static nodeList when wants all elements matching a CSS selector.

                     //  Ans to the Question no. 02 //  
    <body>
       <div id="container">
       <p>First paragraph</p>
      </div>

      <script>
    
      const newPara = document.createElement("p");

    newPara.textContent = "I’m a new paragraph!";

    const container = document.getElementById("container");
    container.appendChild(newPara);
    </script>
    </body>

                      
                       //  Ans to the Question no. 03 //  

    Event Bubbling means bubbling up the DOM tree. First the event runs on the target element, then on its parent, then on the parent’s parent, and so on, until it reaches the document.

    when a user clicks a button within a div, the click event first triggers the event handler on the button, then on its parent div, then its grandparent, and so on, until it reaches the top of the DOM. This allows for event delegation, where a single event listener on a parent element can handle events from multiple child elements.                    
                    

                    //  Ans to the Question no. 04 // 

    Event Delegation is a technique where instead of adding event listeners to each child element, you add one listener to a parent element, and then detect which child triggered the event using the event.target

    Instead of adding hundreds of listeners adding just one to increase performance. Uses less memory and improves speed. Handles Dynamic Content Works for elements added later without re-attaching listeners. It is cleaner Code Easier to maintain one listener instead of many.                

                    //  Ans to the Question no. 05 //

    1. event.preventDefault() : Stops the default browser behavior of an event.It does not stop the event from bubbling.           

    2. event.stopPropagation() : Stops the event bubbling.The event will not move up or down the DOM tree.It does NOT stop the default browser behavior.     
