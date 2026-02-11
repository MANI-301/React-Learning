import {render, screen} from "@testing-library/react";
import '@testing-library/jest-dom';
import userEvent from "@testing-library/user-event";
import FormValComp from "./components/ClassBased/FormValComp";

test("Show typed text",()=>{
    render(<FormValComp/>);
    const finput = screen.getByPlaceholderText("enter first name");
    userEvent.type(finput,"mani");
});


// test("Form valadation test case",()=>{
//     render(<FormValComp />);
//     const ftype = screen.getByRole("textbox");
//     expect(ftype).toBeInTheDocument();
// });