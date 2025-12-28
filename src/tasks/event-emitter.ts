class EventEmitter {
    private events = new Map<string, (() => void)[]>();

    on(eventName: string, callback: () => void) {
        const existingEvents = this.events.get(eventName);
        if (existingEvents && existingEvents.length > 0) {
            existingEvents.push(callback);
        } else {
            this.events.set(eventName, [callback]);
        }
        return this;
    }
    off(eventName: string, callback: () => void) {
        const existingEvents = this.events.get(eventName);
        if (existingEvents && existingEvents.length > 0) {
            const filteredArray = existingEvents.filter((cb) => {
                return cb !== callback;
            });
            this.events.set(eventName, filteredArray);
        }
        return this;
    }

    emit(event: string) {
        const existingEvent = this.events.get(event);
        if (existingEvent && existingEvent.length > 0) {
            existingEvent.forEach((callback) => {
                try {
                    callback();
                } catch (error) {
                    if (error instanceof Error) {
                        console.log(error.message);
                    } else {
                        console.log(error);
                    }
                }
            });
        }
        return this;
    }
}

const cb1 = () => {
    console.log("callback 1");
};

const cb2 = () => {
    console.log("callback 2");
};

const emitter = new EventEmitter();
emitter.on("event", cb1).on("event", cb2).emit("event");
emitter.off("event", cb1).emit("event");
