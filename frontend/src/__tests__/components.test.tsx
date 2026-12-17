import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ActivityCoverGrid } from "@/components/ActivityCoverGrid";
import { PersonalFilmstrip } from "@/components/PersonalFilmstrip";
import HomePage from "@/app/page";
import CareerPage from "@/app/career/page";
import ExtracurricularsPage from "@/app/extracurriculars/page";
import PersonalPage from "@/app/personal/page";
import DigitalTwinPage from "@/app/twin/page";
import { ACTIVITY_PHOTOS } from "@/data/extracurriculars";
import { PERSONAL_FILMSTRIP } from "@/data/personal";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Interactive Victorian Silicon Components", () => {
  it("renders mountain quote box, portrait with caption, updated quote box, bio with contact links underneath, and no separate Built to Build section", () => {
    render(<HomePage />);
    expect(screen.getByTestId("quote-cover-banner")).toHaveTextContent(
      /Early to bed, early to rise, work like hell, and advertise/i
    );
    expect(
      screen.getByRole("heading", { name: /Who I Am/i, level: 1 })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Built to Build/i })
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("side-portrait-column")).toHaveTextContent(
      /Alpine Ridge, Summit Overlook/i
    );
    expect(screen.getByTestId("side-portrait-column")).toHaveTextContent(
      /Built to Build/i
    );
    expect(screen.getByTestId("side-portrait-column")).toHaveTextContent(
      /I lead people, build systems, and turn ambitious ideas into reality/i
    );
    expect(screen.getByTestId("home-bio-content")).toHaveTextContent(
      /engineer by training, a leader by habit, and a builder by ambition/i
    );
    const contactLinks = screen.getByTestId("bio-contact-links");
    expect(contactLinks).toHaveTextContent(/Talk to My Digital Twin/i);
    expect(contactLinks).toHaveTextContent(/LinkedIn/i);
    expect(contactLinks).toHaveTextContent(/GitHub/i);
    expect(contactLinks).toHaveTextContent(/Email/i);
    expect(screen.getByTestId("home-twin-button")).toHaveAttribute(
      "href",
      "/twin"
    );
    expect(screen.queryByText(/uvm_report/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/3\.6 \/ 4\.0/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/IELTS/i)).not.toBeInTheDocument();
  });

  it("toggles the mobile navigation menu cleanly", () => {
    render(<Navbar />);
    const toggle = screen.getByRole("button", { name: /open navigation menu/i });
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i })
    ).not.toBeInTheDocument();

    fireEvent.click(toggle);
    expect(
      screen.getByRole("navigation", { name: /mobile navigation/i })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /close navigation menu/i })
    );
    expect(
      screen.queryByRole("navigation", { name: /mobile navigation/i })
    ).not.toBeInTheDocument();
  });

  it("omits generic footer credits from the footer", () => {
    render(<Footer />);
    expect(screen.queryByText(/Built with Next\.js/i)).not.toBeInTheDocument();
  });

  it("renders ActivityCoverGrid mosaic, expands all 20 photos, and controls lightbox", () => {
    render(<ActivityCoverGrid photos={ACTIVITY_PHOTOS} coverCount={16} />);
    const grid = screen.getByTestId("activity-cover-grid");
    expect(grid.querySelectorAll("img")).toHaveLength(16);

    fireEvent.click(screen.getByRole("button", { name: /open all 20 photos/i }));
    expect(grid.querySelectorAll("img")).toHaveLength(20);

    fireEvent.click(grid.querySelectorAll("button")[0]);
    expect(screen.getByTestId("activity-lightbox")).toBeInTheDocument();
    expect(screen.getByText(/Frame 1 of 20/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /next photograph/i }));
    expect(screen.getByText(/Frame 2 of 20/i)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByTestId("activity-lightbox")).not.toBeInTheDocument();
  });

  it("renders all 13 filmstrip frames on the Personal banner", () => {
    render(<PersonalFilmstrip images={PERSONAL_FILMSTRIP} />);
    expect(screen.getAllByTestId("filmstrip-frame")).toHaveLength(13);
  });

  it("defaults Career to Digital Verification and switches tracks and specimens", () => {
    window.scrollTo = vi.fn();
    render(<CareerPage />);

    expect(screen.getByTestId("active-track-heading")).toHaveTextContent(
      "Digital Design & Verification"
    );

    fireEvent.click(
      screen.getByRole("tab", { name: /32-Bit 5-Stage Pipelined MIPS32/i })
    );
    expect(screen.getByTestId("active-specimen-plate")).toHaveTextContent(
      "105.7 MHz"
    );

    fireEvent.click(
      screen.getByRole("button", { name: /Embedded & Hardware/i })
    );
    expect(screen.getByTestId("active-track-heading")).toHaveTextContent(
      "Embedded & Hardware"
    );
    expect(
      screen.getByText(/Low Voltage Hardware Engineer/i)
    ).toBeInTheDocument();
  });

  it("cycles through all 6 featured trip photos and Campus Journey chapters", () => {
    render(<ExtracurricularsPage />);
    expect(screen.getByTestId("featured-trip-section")).toBeInTheDocument();
    expect(
      screen.getByTestId("featured-trip-thumbnails").querySelectorAll("button")
    ).toHaveLength(6);

    fireEvent.click(
      screen.getByRole("button", { name: /next featured trip photo/i })
    );
    expect(screen.getByTestId("featured-trip-caption")).toHaveTextContent(
      /Keynote roundtable/i
    );

    expect(screen.getByTestId("journey-chapter-folio")).toHaveTextContent(
      "Starting From Scratch"
    );
    fireEvent.click(screen.getByRole("button", { name: /^Next$/i }));
    expect(screen.getByTestId("journey-chapter-folio")).toHaveTextContent(
      "Finding My Stride"
    );
  });

  it("flips through Personal thoughts notebook without reactions or long-form drafts", () => {
    render(<PersonalPage />);
    expect(screen.getByTestId("thoughts-notebook")).toHaveTextContent(
      "Titles Fade, the Progression Stays"
    );
    expect(screen.queryByText(/reactions/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Read on LinkedIn/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Starter Essay/i)).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /Next Note/i }));
    expect(screen.getByTestId("thoughts-notebook")).toHaveTextContent(
      "What a Week Abroad Changed"
    );
  });

  it("sends a question to Digital Twin API and renders reply without memory footer", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        reply: "I spent an unforgettable week in the Alps with fellow engineers.",
        topics: ["Global Engineering Fellowship & Alpine Summit"],
        model: "nvidia/nemotron-3-ultra-550b-a55b:free",
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<DigitalTwinPage />);
    expect(screen.getByTestId("twin-starter-prompts")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /Tell me about your week in the Alps/i })
    );

    expect(
      await screen.findByText(/unforgettable week in the Alps/i)
    ).toBeInTheDocument();
    expect(screen.queryByText(/^Memory:/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/Relevant memories are pulled on demand/i)
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /New Chat/i }));
    expect(screen.getByTestId("twin-starter-prompts")).toBeInTheDocument();

    vi.unstubAllGlobals();
  });

  it("shows a natural in-character reply instead of technical API errors when busy", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({
        error:
          "I am on a quick tea break right now. Give me a moment and ask again, I will get right back to you.",
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<DigitalTwinPage />);
    fireEvent.click(
      screen.getByRole("button", { name: /Who are you and what drives you/i })
    );

    expect(await screen.findByText(/quick tea break/i)).toBeInTheDocument();
    expect(screen.queryByText(/OpenRouter/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/free model/i)).not.toBeInTheDocument();

    vi.unstubAllGlobals();
  });
});
