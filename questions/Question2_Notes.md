Possible Solutions for Reducing Record Size

* Use 'unretrievableAttributes'
  * Mark non-searchable metadata as unretrievable. 
  * This data won't be returned in search results but can still be used for filtering/ranking, reducing your record size significantly.
* Store metadata externally
  * Keep only search-relevant data in Algolia and store additional metadata in your own database. 
  * Use the record's objectID to link the two when displaying full reviews.
* Use 'attributesToRetrieve' in Search Queries
  * You can define attributesToRetrieve in your search setup.
  * This will only retrieve fields you actually need in search results.
* Compress or summarize large fields
  * If you have long text fields, consider storing abbreviated versions in Algolia and full versions in your database.
* Split Large Records into Multiple Smaller Records
  * For content like long articles or extensive catalogs, break them into chunks.
  * Algolia works better with a larger number of smaller records, than fewer large records.


  P.S. Here's our documentation on record size optimization if you'd like to explore options while we connect: https://www.algolia.com/doc/guides/sending-and-managing-data/prepare-your-data/how-to/reducing-object-size/