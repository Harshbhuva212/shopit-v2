class APIFilters {
    constructor(query, queryStr) {
        this.query = query;
        this.queryStr = queryStr;
    }

    search() {
        if (this.queryStr.keyword) {
            const keyword = {
            name: {
            $regex: `${this.queryStr.keyword}`,
            $options: "i",
            },
        };
        console.log("CATEGORY VALUE:", this.queryStr.category);

        this.query = this.query.find(keyword);
        }

        return this;
    }

    filters() {
        const queryCopy = { ...this.queryStr };

        // Remove non-filter fields
        const removeFields = ["keyword", "page", "limit"];
        removeFields.forEach((el) => delete queryCopy[el]);

        // 🔥 PRICE FILTER (min / max)
        if (queryCopy.min || queryCopy.max) {
            queryCopy.price = {};

            if (queryCopy.min) {
            queryCopy.price.$gte = Number(queryCopy.min);
            }

            if (queryCopy.max) {
            queryCopy.price.$lte = Number(queryCopy.max);
            }

            delete queryCopy.min;
            delete queryCopy.max;
        }

        // RATINGS FILTER
        if (queryCopy.ratings) {
            queryCopy.rating = { $gte: Number(queryCopy.ratings) };
            delete queryCopy.ratings;   // 🔥 VERY IMPORTANT
        }

        // 🔥 CATEGORY FILTER
        if (queryCopy.category) {
            queryCopy.category = queryCopy.category;
        }

        console.log("FINAL FILTER QUERY:", queryCopy); // Debug

        this.query = this.query.find(queryCopy);
        return this;
        }


    pagination(resPerPage) {
        const currentPage = Number(this.queryStr.page) || 1;
        const skip = resPerPage * (currentPage - 1);

        this.query = this.query.limit(resPerPage).skip(skip);
        return this;
    }
}

export default APIFilters;