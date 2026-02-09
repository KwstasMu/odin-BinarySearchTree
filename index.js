class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(arr) {
    this.arr = [...new Set(arr.sort((a, b) => a - b).filter(Boolean))];
    this.root = null;
    this.#buildTree(this.arr);
  }

  #buildTree(arr, start = 0, end = arr.length - 1) {
    if (start > end) return null;

    let mid = Math.floor((start + end) / 2);
    let root = new Node(arr[mid]);

    root.left = this.#buildTree(arr, start, mid - 1);
    root.right = this.#buildTree(arr, mid + 1, end);

    this.root = root;

    return root;
  }

  includes(value) {
    let found = false;
    let root = this.root;

    while (!found && root) {
      if (value < root.value) root = root.left;
      else if (value > root.value) root = root.right;
      else found = true;
    }

    return found;
  }

  insert(value) {
    let node = new Node(value);

    if (!this.root) {
      this.root = node;
      return;
    }

    let root = this.root;
    let prev = root;

    while (root) {
      prev = root;
      if (value < root.value) {
        root = root.left;
      } else if (value > root.value) root = root.right;
      else return;
    }

    if (value < prev.value) prev.left = node;
    else prev.right = node;
  }

  deleteItem(value, root = this.root) {
    if (!root) return root;

    if (value < root.value) root.left = this.deleteItem(value, root.left);
    else if (value > root.value)
      root.right = this.deleteItem(value, root.right);
    else {
      if (root.left === null) return root.right;
      if (root.right === null) return root.left;

      let successor = root.right;
      while (successor && successor.left) {
        successor = successor.left;
      }

      root.value = successor.value;
      root.right = this.deleteItem(successor.value, root.right);
    }

    return root;
  }

  levelOrderForEachIteration(cb) {
    if (!cb) throw new Error('Callback function is required.');

    if (!this.root) return;

    let queue = [this.root];
    let i = 0;

    while (i < queue.length) {
      let node = queue[i++];
      cb(node.value);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  levelOrderForEachRecursion(cb, queue = [this.root]) {
    if (!cb) throw new Error('Callback function is required.');

    if (!this.root || queue.length === 0) return;

    let node = queue.shift();
    cb(node.value);

    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);

    this.levelOrderForEachRecursion(cb, queue);
  }

  inOrderForEach(cb, root = this.root) {
    if (!cb) throw new Error('Callback function is required.');
    if (root === null) return;

    this.inOrderForEach(cb, root.left);
    cb(root.value);
    this.inOrderForEach(cb, root.right);
  }

  preOrderForEach(cb, root = this.root) {
    if (!cb) throw new Error('Callback function is required.');
    if (root === null) return;

    cb(root.value);
    this.preOrderForEach(cb, root.left);
    this.preOrderForEach(cb, root.right);
  }

  postOrderForEach(cb, root = this.root) {
    if (!cb) throw new Error('Callback function is required.');
    if (root === null) return;

    this.postOrderForEach(cb, root.left);
    this.postOrderForEach(cb, root.right);
    cb(root.value);
  }

  height(value, root = this.root) {
    if (!root) return undefined;

    if (value < root.value) return this.height(value, root.left);
    if (value > root.value) return this.height(value, root.right);

    function subTreeHeight(node) {
      if (!node) return -1;
      let leftHeight = subTreeHeight(node.left);
      let rightHeight = subTreeHeight(node.right);
      return Math.max(leftHeight, rightHeight) + 1;
    }

    return subTreeHeight(root);
  }

  depth(value) {
    if (!this.root) return undefined;

    let root = this.root;
    let d = 0;

    while (root) {
      if (value < root.value) {
        root = root.left;
        d++;
      } else if (value > root.value) {
        root = root.right;
        d++;
      } else {
        return d;
      }
    }
    return undefined;
  }

  isBalanced(root = this.root) {
    if (root === null) return true;

    function checkBalance(root) {
      if (root === null) return -1;

      let leftHeight = checkBalance(root.left);
      if (leftHeight === null) return null;

      let rightHeight = checkBalance(root.right);
      if (rightHeight === null) return null;

      if (Math.abs(leftHeight - rightHeight) > 1) return null;

      return Math.max(leftHeight, rightHeight) + 1;
    }

    return checkBalance(root) !== null;
  }

  reBalance(root = this.root) {
    if (!root) return;

    let arr = []
    
    this.inOrderForEach(node => arr.push(node))

    this.root = this.#buildTree(arr)
  }

  prettyPrint(node, prefix = '', isLeft = true) {
    if (node === null) {
      return;
    }
    if (node.right !== null) {
      this.prettyPrint(
        node.right,
        `${prefix}${isLeft ? '│   ' : '    '}`,
        false,
      );
    }
    console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
    if (node.left !== null) {
      this.prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }
  }
}

function getArr(n) {
  let arr = [];
  for (let i = 0; i <= n; i++) {
    arr.push(Math.floor(Math.random() * 100));
  }
  return arr;
}

let arr = getArr(10)

let tree = new Tree(arr)

console.log(tree.isBalanced())
tree.levelOrderForEachIteration(console.log)
tree.inOrderForEach(console.log)
tree.preOrderForEach(console.log)
tree.postOrderForEach(console.log)

tree.insert(200)
tree.insert(300)
tree.insert(400)
tree.insert(500)
console.log(tree.isBalanced())

tree.reBalance()
console.log(tree.isBalanced())
tree.levelOrderForEachIteration(console.log)
tree.inOrderForEach(console.log)
tree.preOrderForEach(console.log)
tree.postOrderForEach(console.log)

tree.prettyPrint(tree.root)