namespace browserWeb{
const checkUrl = "https://"

 export class Browser {
   text: string 

   constructor() {
       this.text = ""
   }

     show(url: string) {
         this.text = url
         if (!this.includesValidHttps(url)) throw "Your connection to this site is not secure"
         // proceed...
     }

   /**
    * the text to find is have a https:// in the the beginning
Determines whether a string contains the characters of a specified string and must have https:// in the beginning otherwise it will not be valid.
    */
     protected includesValidHttps(text: string): boolean {
         const prefix = "https://"
         const suffix = ".com"

         // check prefix exists and not crumbled
         const idx = text.indexOf(prefix)
         if (idx === -1) return false
         if (idx > 0 && text[idx - 1] !== " ") return false // crumbled before

         // check suffix manually
         if (text.length < suffix.length) return false
         const lastPart = text.slice(text.length - suffix.length)
         if (lastPart !== suffix) return false

         // check there's something between prefix and suffix
         const middle = text.slice(prefix.length, text.length - suffix.length)
         if (middle.length === 0) return false

         return true
     }

   protected includes(searchString: string, start: number) {
       return -1 != this.text.indexOf(searchString, start)
   }
 }
}

new browserWeb.Browser().show("https://discourse.com")
