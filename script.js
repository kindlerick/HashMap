class HashMap {

    constructor(initialCapacity = 16, loadFactor = 0.8) {

        this.loadFactor = loadFactor;
        this.capacity = initialCapacity;
        this.size = 0;
        this.table = new Array(this.capacity);
    }

    hash(key) {

        let hashCode = 0;

        const primeNumber = 31;

        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }

        return hashCode;
    }

    set(key, value) {

        const index = this.hash(key) % this.capacity;
        if (!this.table[index]) {
            this.table[index] = [];
        }
        if (!this.has(key)) {
            this.table[index].push([key, value]);
            this.size++;
        }
    }

    get(key) {


    }


    has(key) {
        const index = this.hash(key) % this.capacity;
        const bucket = this.table[index];
        if (!bucket) return false;

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) return true;
        }
        return false;

    }

    length() {

        return this.size;
    }

    clear() {

        this.table = [];
    }

    remove(key) {

        const index = this.hash(key) % this.capacity;
        const bucket = this.table[index];
        if (!bucket) return false;
    
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1); // remove this key-value pair
                this.size--;
                return true;
            }
        }
    
        return false; // key not found
    }

    keys() {

        let array = [];
        for (let i = 0; i < this.table.length; i++) {
            const bucket = this.table[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    array.push(bucket[j][0]); // key
                }
            }
        }
        return array;
    }

    values() {

        let array = [];
        for (let i = 0; i < this.table.length; i++) {
            const bucket = this.table[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    array.push(bucket[j][1]); // value
                }
            }
        }
        return array;
    }

    entries() {

        let array = [];
        for (let i = 0; i < this.table.length; i++) {
            const bucket = this.table[i];
            if (bucket) {
                for (let j = 0; j < bucket.length; j++) {
                    array.push([bucket[j][0], bucket[j][1]]); // [key, value]
                }
            }
        }
        return array;
    }

}


const test = new HashMap();
