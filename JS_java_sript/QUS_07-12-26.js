/*

Part A – Beginner
-------------------

1. Personal greeting card
Create a small webpage with a text box for a person's name and a Show Greeting button. When clicked, display
“Hello, [name]!” inside a paragraph. If the input is empty, display a validation message. Use value, textContent and
addEventListener().

2. Heading and theme changer
Build a page with a heading and two buttons: Change Heading and Change Background. The first button changes
the heading text; the second changes the page background. Use getElementById() or querySelector() and the
style property.

3. Highlight text inputs only
Create a form containing text, email, password and number inputs. Use querySelectorAll('input[type="text"]') to
select only text inputs and give them a light-yellow background. Do not change the other input types.
4. Find elements using CSS selectors
Create a product information section containing headings and paragraphs, including nested elements. Use
querySelectorAll('.product p') to change all paragraphs inside the product section. Then use
querySelectorAll('.product > p') to change only direct child paragraphs. Observe and explain the difference.
5. Show and hide password
Create a password field and a checkbox labelled Show password. When checked, change the input type to text;
when unchecked, change it back to password. Use type, checked and an event listener.
6. Character counter
Create a feedback textarea with a maximum of 200 characters. Display the number of characters typed and the
remaining characters. Update the counter whenever the user types by using the input event and textContent.
7. Image preview switcher
Display a product image with two buttons labelled Previous and Next. Store at least three image paths in an array
and change the image using the src property. Prevent the index from going outside the array boundaries.

Part B – Beginner to Intermediate
-------------------------------------

8. Registration form validation
Create a registration form with name, email and password fields. On form submission, prevent the default page reload
and validate that all fields are filled. Check that the email contains a reasonable email format and that the password
has at least 8 characters. Display error messages near the relevant fields. Use submit, preventDefault(), value and
textContent.
9. Course selection summary
Create a course registration form with a name input, a course dropdown and a Register button. When submitted,
show a summary containing the student's name and selected course. Use the dropdown's value and the change or
submit event.
10. Dynamic task list
Build a To-Do List where a user can enter a task and add it to a list. Each task must have a Complete button and a
Delete button. Use createElement(), appendChild(), classList.toggle() and remove(). Do not add empty tasks.
11. Student directory with search
Create a student directory containing at least five sample student names. Add a search box. As the user types, show
only students whose names contain the search text, ignoring uppercase/lowercase differences. Use the input event,
filter() and DOM updates.
12. Dynamic student table
Create a form with student name, email and course fields. When the user submits valid data, add a new row to a table
containing those details and a Delete button. Use createElement(), textContent and appendChild(). Clear the form
after a successful addition.
13. Delete table rows using event delegation
Continue the student table from Question 12. Attach a single click listener to the table body instead of adding a
separate listener to every Delete button. When a Delete button is clicked, remove its corresponding table row. Use
event.target, closest('tr') and remove().
14. Product card generator
Create a small form with product name, price and category. When submitted, create a product card showing those
values and a Remove button. Add a CSS class to each card and use event delegation to remove a card. Create text
nodes/elements safely; do not insert user-entered values through innerHTML.
15. FAQ accordion
Create at least four frequently asked questions. Clicking a question should show or hide its answer. Use
addEventListener() and classList.toggle(). Ensure that the answer visibility and button indicator stay in sync.
Page 2
JavaScript DOM Lab Practical | Beginner to Intermediate

Part C – Practical Challenges
------------------------------------

16. Shopping cart quantity controller
Display three products with a name, unit price, quantity and line total. Provide + and - buttons for each product.
Update the quantity and line total when clicked, and display the grand total. Quantity must never go below zero. Use
event delegation and DOM text updates.
17. Modal confirmation
Create a page with a Delete Account button. Clicking it opens a confirmation modal with Cancel and Confirm
buttons. Cancel closes the modal without action; Confirm displays a deletion confirmation message. Close the modal
when the user clicks the backdrop, but not when clicking inside the modal. Use event.target and
event.stopPropagation() where appropriate.
18. Theme preference
Create a light/dark theme switcher. Use a CSS class on the body to apply the theme. Save the selected theme in
localStorage and restore it when the page is refreshed. Use classList.toggle(), localStorage and DOM events.
19. Employee directory filters
Display a list of employees with their department. Add a text search box and a department dropdown. The displayed
list must match both selected filters. Provide a message when no employee matches. Use querySelectorAll(),
filter(), input and change events.
20. Form with conditional fields
Create an enquiry form with a dropdown for enquiry type: General, Course or Placement. Show an additional course
field only when Course is selected, and show a company field only when Placement is selected. Use change, hidden
or classList.

Part D – DOM Concepts: Short Coding Tasks
---------------------------------------------

1. Select all paragraphs inside an element with ID content and change their text color.
2. Select only the direct li children of a ul element and add a CSS class to them.
3. Read the text of an element using both textContent and innerText. Include one hidden child and compare the
results.
4. Use getAttribute() and setAttribute() to read and update an image's alt attribute.
5. Use classList.contains() to check whether a menu has the class active.
6. Create a new paragraph using createElement(), add text using textContent, and insert it before an existing
heading.
7. Use parentElement, children and nextElementSibling to display the relationships between elements in a small
nested layout.

*/