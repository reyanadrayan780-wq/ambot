function isValidParentheses(s) {
    const stack = [];
    
    // Hash map to keep track of matching pairs
    const map = {
        '(': ')',
        '{': '}',
        '[': ']'
    };

    for (let i = 0; i < s.length; i++) {
        let char = s[i];
        
        // If the character is an opening bracket, push the corresponding closing bracket to the stack
        if (map[char]) {
            stack.push(map[char]);
        } 
        // If it's a closing bracket
        else {
            // Check if the stack is empty or if the top of the stack doesn't match the current character
            if (stack.length === 0 || stack.pop() !== char) {
                return false;
            }
        }
    }
    
    // If the stack is empty, all brackets were properly closed
    return stack.length === 0;
}

// Test Cases
console.log('Testing "()":', isValidParentheses("()"));           // Expected: true
console.log('Testing "()[]{}":', isValidParentheses("()[]{}"));   // Expected: true
console.log('Testing "(]":', isValidParentheses("(]"));           // Expected: false
console.log('Testing "([)]":', isValidParentheses("([)]"));       // Expected: false
console.log('Testing "{[]}":', isValidParentheses("{[]}"));       // Expected: true