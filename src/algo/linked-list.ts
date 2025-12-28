class LinkedListNode<T> {
    private _value: T;
    private _next: LinkedListNode<T> | null = null;
    constructor(value: T, next?: LinkedListNode<T> | null) {
        this._value = value;
        if (next) {
            this._next = next;
        }
    }

    get value(): T {
        return this._value;
    }

    set value(value: T) {
        this._value = value;
    }

    get next(): LinkedListNode<T> | null {
        return this._next;
    }

    set next(value: LinkedListNode<T> | null) {
        this._next = value;
    }
}

class LinkedList<T> {
    private _tail: LinkedListNode<T> | null = null;
    private _head: LinkedListNode<T> | null = null;

    get tail(): LinkedListNode<T> | null {
        return this._tail;
    }

    set tail(value: LinkedListNode<T> | null) {
        this._tail = value;
    }

    get head(): LinkedListNode<T> | null {
        return this._head;
    }

    set head(value: LinkedListNode<T> | null) {
        this._head = value;
    }

    constructor(values?: Array<T>) {
        if (values) {
            let previousValue: LinkedListNode<T> | null = null;
            values.forEach((value, index) => {
                const node = new LinkedListNode(value);
                if (!previousValue) {
                    this._head = node;
                } else {
                    previousValue.next = node;
                }
                if (index === values.length - 1) {
                    this._tail = node;
                }
                previousValue = node;
            });
        }
    }

    add(value: T) {
        const newNode = new LinkedListNode(value);
        if (!this._head) {
            this._head = newNode;
        }
        if (this._tail) {
            this._tail.next = newNode;
        }
        this._tail = newNode;
    }

    remove(value: T) {
        let previousNode = null;
        let currentNode = this._head;
        while (currentNode) {
            if (currentNode.value === value) {
                if (previousNode) {
                    previousNode.next = currentNode.next;
                } else {
                    this._head = null;
                    this._tail = null;
                }
                return;
            } else {
                previousNode = currentNode;
                currentNode = currentNode.next;
            }
        }
    }

    toString() {
        let currentNode = this._head;
        const result = [];
        while (currentNode) {
            result.push(currentNode.value);
            currentNode = currentNode.next;
        }
        return result.join(", ");
    }
}

const list = new LinkedList<number>();

list.add(1);
console.log(1, list.toString());
list.remove(1);
console.log(2, list.toString());
list.add(1);
list.add(2);
list.add(3);
console.log(list.toString());
list.remove(2);
console.log(list.toString());
