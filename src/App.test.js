import { render, screen , fireEvent } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom';
import Sum from "./testing/Sum";
import GreetComp from './testing/GreetComp';
import Form from './testing/Form';

// test("renders learn react link", () => {
//     const { getByText } = render(<App />);
//     const linkElement = getByText(/learn react/i);
//     expect(linkElement).toBeInTheDocument();
// });

test("Check sum of two numbers", () => {
    render(<Sum a={10} b={20}/>)
    const store = screen.getByText("30");
    expect(store).toBeInTheDocument();
});

test('checks whether "Good Afternoon All My Dear Friends" text is available', () => {
  
  render(<GreetComp/>);
  
  const linkElement = screen.getByText("Good Afternoon All My Dear Friends");
  
  expect(linkElement).toBeInTheDocument();
});


test('renders learn react link', () => {
    render(<Form />);
    const imgtitle = screen.getByTitle("AI gernerated image");
    expect(imgtitle).toBeInTheDocument();
});

test("Test case for input field", () => {
    render(<Form/>);

    let checkInput = screen.getByRole("textbox");
    expect(checkInput).toBeInTheDocument();

    let CheckPlaceholder = screen.getByPlaceholderText("Enter your name");
    expect(CheckPlaceholder).toBeInTheDocument();

    expect(checkInput).toHaveAttribute("name","username");

    expect(checkInput).toHaveAttribute("id","1");
});


describe("UI test case group", () => {
    test("Test case 1", () => {
    render(<Form/>);
    let checkInput = screen.getByRole("textbox");
    expect(checkInput).toHaveAttribute("name","username");
        });


    test("Test case 2", () => {
           render(<Form/>);
         let checkInput = screen.getByRole("textbox");
         expect(checkInput).toHaveAttribute("name","username");
    });

      test("Test case 3", () => {
         render(<Form/>);
        let checkInput = screen.getByRole("textbox");
        expect(checkInput).toHaveAttribute("name","username");
    });

    describe("Nested test case group", () => {
        test("Nested Test case", () => {
           render(<Form/>);
            let checkInput = screen.getByRole("textbox");
            expect(checkInput).toHaveAttribute("name","username")
        })
    });
});
  
 
test("click event test case",()=>{
  render(<Form/>)
  const btn = screen.getByRole("button")
  fireEvent.click(btn)
  expect(screen.getByText("updated data")).toBeInTheDocument()
});