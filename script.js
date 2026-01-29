const annoyer ={
    phrases :['AHHH', 'shit', 'oHHH my GOd', 'shit! here we go a gain'],

    pickphrase(){
       let idx =  Math.floor(Math.random() * this.phrases.length)
        return this.phrases[idx]
    },

    start(){
        this.ID = setInterval(()=>{ //set interval usually rerturn as ID, the only way to get that ID
            console.log(this.pickphrase())
        }, 3000)
    },

    finish(){
        clearInterval(this.ID)
    }                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           

}