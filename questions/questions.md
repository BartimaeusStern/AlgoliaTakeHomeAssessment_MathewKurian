*Question 1*  

 
From: marissa@startup.com  
Subject:  Bad design  

Hello,  
  
Sorry to give you the kind of feedback that I know you do not want to hear, but I really hate the new dashboard design. Clearing and deleting indexes are now several clicks away. I am needing to use these features while iterating, so this is inconvenient.  
   
Thanks,  
Marissa

--

Hi Marissa,

Thank you for your honest feedback, we really appreciate you taking the time to share your experience.

I’m sorry to hear that the new dashboard design is making your workflow more cumbersome. We understand how important it is to have easy access to actions like clearing or deleting indices when you're iterating quickly.

To help streamline this for you, a faster way to perform these actions is through our API or the Algolia CLI. Both allow you to clear or delete indices with just a single command or API call. I've attached a document with CLI instructions and a link to our documentation. If you'd prefer, I'm also happy to create a ready-to-use script using Algolia's API that you can run to delete or clear indices.

Thanks again for your input, I've shared your valuable feedback with our product team. If you'd like help setting up the CLI, want that custom script, or would like to jump on a quick Zoom call to walk through it together, just let me know. And please don't hesitate to reach out if you need anything else!

Best regards,

Mathew Kurian
Customer Success Engineer
Algolia Support Team
--


*Question 2*:   
  
From: carrie@coffee.com  
Subject: URGENT ISSUE WITH PRODUCTION!!!!  
  
Since today 9:15am we have been seeing a lot of errors on our website. Multiple users have reported that they were unable to publish their feedbacks and that an alert box with "Record is too big, please contact enterprise@algolia.com".  
  
Our website is an imdb like website where users can post reviews of coffee shops online. Along with that we enrich every record with a lot of metadata that is not for search. I am already a paying customer of your service, what else do you need to make your search work?  
  
Please advise on how to fix this. Thanks.

--

Hi Carrie,

Thank you for reaching out. I'm sorry you're experiencing this issue with your production site, and I understand how disruptive this must be for your users. Based on the error message, your records are exceeding Algolia's 100KB size limit per record. This is a technical limit, not a pricing tier restriction, across all Algolia plans. It's designed that way to ensure fast search performance.

Now the most likely reason is the amount of metadata included in each record. You mentioned enriching records with metadata not needed for search. When records contain large amounts of non-searchable data (like extensive metadata, long text fields, or embedded content), they can quickly exceed the size limit.

So as to help implement the best solution for your use case. Could you share:
* An example of what data you're currently storing in each record?
* Which fields are essential for search vs. just metadata?

Once I review this, I'll provide specific strategies to help reduce your record sizes. In the meantime I've attached some Algolia documentation on reducing record sizes, and some immediate solutions you can try. I'm also happy to jump on a call today if you'd like to walk through all this info together. Just let me know what time works for you!

We truly value your business Carrie, and want to ensure your search experience works seamlessly.

Best regards,

Mathew Kurian
Customer Success Engineer
Algolia Support Team
--


*Question 3*:   


From: marc@hotmail.com  
Subject: Error on website  
  
Hi, my website is not working and here's the error:  
  
![error message](./error.png)  
  
Can you fix it please?  

Answer: Ask for clarifying info

--

Hi Marc,

Thank you for reaching out about this issue. I can see from the error message that your site's having trouble loading the Searchkit library, preventing your search functionality from working properly. It's a common issue, usually stemming from missing imports or dependency problems.

The error 'searchkit is not defined' typically means that either:
* The Searchkit library isn't being imported correctly in your code
* There's a build configuration issue with your bundler (I noticed you're using Parcel)
* Or the script is trying to run before the library has fully loaded

I've enclosed some common solutions in the attached document. If after testing them, you're still seeing the same Searchkit issue, please share the following to help narrow down the root cause.
* Your package.json dependencies
* Any additional console errors you're seeing
* Your Parcel bundler configuration
* How you're importing Searchkit

I'd be happy to help you troubleshoot this further if the issue persists. We can schedule a quick call to walk through this together, or I can provide more detailed implementation guidance via email. Looking forward to getting your search back up and running Marc!

Best regards,

Mathew Kurian
Customer Success Engineer
Algolia Support Team
--