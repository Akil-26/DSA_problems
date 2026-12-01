class LRUCache {
    /**
     * @param {number} capacity
     */
    constructor(capacity) {
        this.cache = new Map();
        this.cap = capacity;
    }

    toend(cache,key){
        const value = cache.get(key)
        cache.delete(key)
        cache.set(key,value)
    }
    /**
     * @param {number} key
     * @return {number}
     */
    get(key) {
        if(!this.cache.has(key)){
            return -1
        }
        this.toend(this.cache,key)
        return this.cache.get(key)
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key, value) {
        if (this.cache.has(key)){
            this.cache.delete(key)
        }else if (this.cap <= this.cache.size){
            const firstkey = this.cache.keys().next().value;
            this.cache.delete(firstkey)
        }
        this.cache.set(key,value)
    }
}
