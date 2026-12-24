import {tasksReducer, actionTaskC, TasksStateType} from "./tasks-reduser";
import {todolistsReducer, actionTodoC, FilterValueType, TodolistDomainType as TodoListType} from "./todolists-reduser";
import {v1} from "uuid";

let todolistId1: string;
let todolistId2: string;

let startState: Array<TodoListType> = []
beforeEach(() => {
    let todolistId1 = v1();
    let todolistId2 = v1();
    startState = [
        {id: todolistId1, title: "What to learn", filter: "all"},
        {id: todolistId2, title: "What to buy", filter: "all"}]
})



test('correct task should be deleted from correct array', () => {
    const startState: TasksStateType = {
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "2", title: "milk", status: 2},
            {id: "3", title: "tea", status: 0}
        ]
    };

    const action = actionTaskC.removeTaskAC("2", "todolistId2");

    const endState = tasksReducer(startState, action)

    expect(endState).toEqual({
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "3", title: "tea", status: 0}
        ]
    });

});
test('correct task should be added to correct array', () => {
    const startState: TasksStateType = {
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "2", title: "milk", status: 2},
            {id: "3", title: "tea", status: 0}
        ]
    };

    const action = actionTaskC.addTaskAC({...startState["todolistId2"][0], id:v1(), title:"juce", todoListId:"todolistId2",status:0});

    const endState = tasksReducer(startState, action)

    expect(endState["todolistId1"].length).toBe(3);
    expect(endState["todolistId2"].length).toBe(4);
    expect(endState["todolistId2"][0].id).toBeDefined();
    expect(endState["todolistId2"][0].title).toBe("juce");
    expect(endState["todolistId2"][0].status).toBe(0);
});
test('status of specified task should be changed', () => {
    const startState: TasksStateType = {
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "2", title: "milk", status: 2},
            {id: "3", title: "tea", status: 0}
        ]
    };

    const action = actionTaskC.updateTaskAC("2", {status:0}, "todolistId2");

    const endState = tasksReducer(startState, action)

    expect(endState["todolistId2"][1].status).toBeFalsy();
    expect(endState["todolistId1"][1].status).toBeTruthy();
});
test('title of specified task should be changed', () => {
    const startState: TasksStateType = {
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "2", title: "milk", status: 2},
            {id: "3", title: "tea", status: 0}
        ]
    };

    const action = actionTaskC.updateTaskAC("2", {title:"Milkyway"}, "todolistId2");
    const endState = tasksReducer(startState, action)

    expect(endState["todolistId2"][1].title).toBe("Milkyway");
    expect(endState["todolistId1"][1].title).toBe("JS");
});

test('new array should be added when new todolist is added', () => {
    const startState: TasksStateType = {
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "2", title: "milk", status: 2},
            {id: "3", title: "tea", status: 0}
        ]
    };

    const action = actionTodoC.addTodolistAC({id:v1(),title:"new todolist",order:0,addedDate:""});

    const endState = tasksReducer(startState, action)


    const keys = Object.keys(endState);
    const newKey = keys.find(k => k != "todolistId1" && k != "todolistId2");
    if (!newKey) {
        throw Error("new key should be added")
    }

    expect(keys.length).toBe(3);
    expect(endState[newKey]).toEqual([]);
});


test('property with todolistId should be deleted', () => {
    const startState: TasksStateType = {
        "todolistId1": [
            {id: "1", title: "CSS", status: 0},
            {id: "2", title: "JS", status: 2},
            {id: "3", title: "React", status: 0}
        ],
        "todolistId2": [
            {id: "1", title: "bread", status: 0},
            {id: "2", title: "milk", status: 2},
            {id: "3", title: "tea", status: 0}
        ]
    };

    const action = actionTodoC.removeTodolistAC("todolistId2");

    const endState = tasksReducer(startState, action)


    const keys = Object.keys(endState);

    expect(keys.length).toBe(1);
    expect(endState["todolistId2"]).toBeUndefined();
});
