import {describe, test, vi, expect} from "vitest";
import {render, screen} from '@testing-library/react'
import Todo from "./Todo.jsx";


describe('Todo.jsx', () => {
	test('renders todo', () => {
		const todo = {text: "Test Todo", done: false}

		render(<Todo todo={todo} onClickDelete={vi.fn()} onClickComplete={vi.fn()} />)

		expect(screen.getByText("Test Todo")).toBeDefined()
		expect(screen.getByText("This todo is not done")).toBeDefined()
	})
})