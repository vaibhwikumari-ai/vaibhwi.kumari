#![cfg(test)]

use super::*;
use soroban_sdk::{Env, String};
use soroban_sdk::testutils::Address as _;

#[test]
fn test_create_and_get_tasks() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let user = soroban_sdk::Address::generate(&env);

    let tasks = client.get_tasks(&user);
    assert_eq!(tasks.len(), 0);

    client.create(&user, &String::from_str(&env, "Buy groceries"));
    let tasks = client.get_tasks(&user);
    assert_eq!(tasks.len(), 1);
    assert_eq!(tasks.get(0).unwrap().task, String::from_str(&env, "Buy groceries"));
    assert_eq!(tasks.get(0).unwrap().completed, false);
}

#[test]
fn test_create_multiple_todos() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let user = soroban_sdk::Address::generate(&env);

    client.create(&user, &String::from_str(&env, "Task 1"));
    client.create(&user, &String::from_str(&env, "Task 2"));
    client.create(&user, &String::from_str(&env, "Task 3"));

    let tasks = client.get_tasks(&user);
    assert_eq!(tasks.len(), 3);
    assert_eq!(tasks.get(0).unwrap().task, String::from_str(&env, "Task 1"));
    assert_eq!(tasks.get(1).unwrap().task, String::from_str(&env, "Task 2"));
    assert_eq!(tasks.get(2).unwrap().task, String::from_str(&env, "Task 3"));
}

#[test]
fn test_complete_todo() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let user = soroban_sdk::Address::generate(&env);

    client.create(&user, &String::from_str(&env, "Learn Soroban"));
    client.complete(&user, &0);

    let tasks = client.get_tasks(&user);
    assert_eq!(tasks.len(), 1);
    assert_eq!(tasks.get(0).unwrap().completed, true);
}

#[test]
fn test_remove_todo() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let user = soroban_sdk::Address::generate(&env);

    client.create(&user, &String::from_str(&env, "Temporary task"));
    let tasks = client.get_tasks(&user);
    assert_eq!(tasks.len(), 1);

    client.remove(&user, &0);
    let tasks = client.get_tasks(&user);
    assert_eq!(tasks.len(), 0);
}

#[test]
fn test_todos_are_per_user() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let alice = soroban_sdk::Address::generate(&env);
    let bob = soroban_sdk::Address::generate(&env);

    client.create(&alice, &String::from_str(&env, "Alice's task"));
    client.create(&bob, &String::from_str(&env, "Bob's task"));

    assert_eq!(client.get_tasks(&alice).len(), 1);
    assert_eq!(client.get_tasks(&bob).len(), 1);
    assert_eq!(
        client.get_tasks(&alice).get(0).unwrap().task,
        String::from_str(&env, "Alice's task")
    );
    assert_eq!(
        client.get_tasks(&bob).get(0).unwrap().task,
        String::from_str(&env, "Bob's task")
    );
}

#[test]
fn test_complete_invalid_id() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let user = soroban_sdk::Address::generate(&env);
    client.create(&user, &String::from_str(&env, "My task"));

    // Complete with invalid id should panic
    let result = client.try_complete(&user, &99);
    assert!(result.is_err());
}

#[test]
fn test_remove_invalid_id() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register(Contract, ());
    let client = ContractClient::new(&env, &contract_id);

    let user = soroban_sdk::Address::generate(&env);
    client.create(&user, &String::from_str(&env, "My task"));

    let result = client.try_remove(&user, &99);
    assert!(result.is_err());
}
