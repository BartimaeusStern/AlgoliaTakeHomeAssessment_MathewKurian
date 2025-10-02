Regarding the Coding Assessment

* I've added comments where I could to explain my reasoning and thought process more.
* I was unsure whether to use convertedObjectIDs and convertedObjectIDsAfterSearch or addedToCartObjectIDsAfterSearch and addedToCartObjectIDs for the Add to Cart button. 
  * They are technically conversion events, so I thought both would apply. 
  * I went with the addToCart event since that matches the button functionality more explicitly. 
* Some other features I wanted to add were some clickable options under the brand and categories facets, and then sending a clicked filters event upon user interaction.


Regarding the Questions

I've included the answer to each question below the customer email, separated by a line break. The attached documents referenced in each answer have been included in the questions directory. They're named Question1_Notes.md, Question2_Notes.md, & Question3_Notes.md.

* For Question 1, I would provide the indexClearScript.mjs file to the user upon request.
  * This way I could have the script checked by other engineers before sending it to the customer, to ensure veracity.
  * I did test it myself locally however after finishing it to verify it works. Made some test indices and cleared and deleted them successfully.

* For Question 2, I did assume that Carries already has a more expensive Grow plan, instead of a Build plan.
  * In reality, I would easily be able to check which plan was active for a customer, so I didn't want to include text in the email asking which plan she was on. 
  * Instead I took the case to be as if she was on a more expensive plan, and what solutions would be available to the customer in that case.

I'm not sure if I've gone above and beyond for the customer answers. I wasn't sure if CSE's usually respond with a brief concise solution, or provide a more robust detailed answer with code solutions and technical explanations. Tried to find a balance between the two.


Further Notes

I've configured relevance in the products index using searchable attributes and custom ranking. I've also verified typo tolerance is turned on, and added some one-way synonyms to help users run accurate searches.

I've also made sure to provide read level support access to my Algolia account. I set it for 14 days instead of 7, just in case.