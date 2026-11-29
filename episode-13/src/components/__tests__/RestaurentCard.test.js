import { render, screen } from "@testing-library/react"
import RestaurantCard, { withOpenLabel } from "../RestaurentCard"
import MOCK_DATA from "../mocks/resCardMock.json"
import "@testing-library/jest-dom"

it("Should render RestaurentCard component with props Data", () => {

    render(<RestaurantCard resData={MOCK_DATA} />);

    const name = screen.getByText("Subway");

    expect(name).toBeInTheDocument();
});

it("Should render RestaurentCard component with Open Now Label", () => {
    // Home work - test HOC : withOpenLabel()
    const RestaurantCardWithOpenLabel = withOpenLabel(RestaurantCard);
    render(<RestaurantCardWithOpenLabel resData={MOCK_DATA} />);

    const openNowLabel = screen.getByText("Open Now");

    expect(openNowLabel).toBeInTheDocument();
});