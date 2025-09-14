// node q1.js a b => Hello-a-b
console.log('Hello-'+ process.argv.slice(2).join('-'))
