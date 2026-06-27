#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec};

#[contracttype]
#[derive(Clone)]
pub struct Todo {
    pub id: u64,
    pub task: String,
    pub completed: bool,
}

#[contracttype]
pub enum DataKey {
    Tasks(Address),
    Counter(Address),
}

#[contract]
pub struct Contract;

#[contractimpl]
impl Contract {
    pub fn create(env: Env, owner: Address, task: String) {
        owner.require_auth();
        let mut tasks: Vec<Todo> = env
            .storage()
            .persistent()
            .get(&DataKey::Tasks(owner.clone()))
            .unwrap_or(Vec::new(&env));
        let mut counter: u64 = env
            .storage()
            .persistent()
            .get(&DataKey::Counter(owner.clone()))
            .unwrap_or(0);
        tasks.push_back(Todo {
            id: counter,
            task,
            completed: false,
        });
        counter += 1;
        env.storage()
            .persistent()
            .set(&DataKey::Tasks(owner.clone()), &tasks);
        env.storage()
            .persistent()
            .set(&DataKey::Counter(owner), &counter);
    }

    pub fn complete(env: Env, owner: Address, id: u64) {
        owner.require_auth();
        let mut tasks: Vec<Todo> = env
            .storage()
            .persistent()
            .get(&DataKey::Tasks(owner.clone()))
            .unwrap_or(Vec::new(&env));
        let mut found = false;
        for i in 0..tasks.len() {
            let mut todo = tasks.get(i).unwrap();
            if todo.id == id {
                todo.completed = true;
                tasks.set(i, todo);
                found = true;
                break;
            }
        }
        assert!(found, "todo not found");
        env.storage()
            .persistent()
            .set(&DataKey::Tasks(owner), &tasks);
    }

    pub fn remove(env: Env, owner: Address, id: u64) {
        owner.require_auth();
        let tasks: Vec<Todo> = env
            .storage()
            .persistent()
            .get(&DataKey::Tasks(owner.clone()))
            .unwrap_or(Vec::new(&env));
        let len_before = tasks.len();
        let mut kept: Vec<Todo> = Vec::new(&env);
        for i in 0..tasks.len() {
            let todo = tasks.get(i).unwrap();
            if todo.id != id {
                kept.push_back(todo);
            }
        }
        assert!(kept.len() < len_before, "todo not found");
        env.storage()
            .persistent()
            .set(&DataKey::Tasks(owner), &kept);
    }

    pub fn get_tasks(env: Env, owner: Address) -> Vec<Todo> {
        env.storage()
            .persistent()
            .get(&DataKey::Tasks(owner))
            .unwrap_or(Vec::new(&env))
    }
}

mod test;
