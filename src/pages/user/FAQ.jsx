import SectionHead from "../../components/common/SectionHead";
import { Collapse } from "antd";
import { MdOutlineHelpCenter } from "react-icons/md";

const items = [
  {
    key: "1",
    label: (
      <div className="flex items-center gap-4">
        <MdOutlineHelpCenter className="inline-block mr-2 text-3xl text-blue-500" />
        <h1 className="font-bold text-xl">
          When and where is the Rainwater Convention 2025 taking place?
        </h1>
        ,
      </div>
    ),
    children: (
      <p className="px-14 font-semibold text-[#4B5563]">
        The Rainwater Convention 2025 will be held on June 15-17, 2025, at the
        Vancouver Convention Centre in Vancouver, Canada. The event spans three
        full days with keynote sessions, workshops, and networking
        opportunities.
      </p>
    ),
  },
  {
    key: "2",
    label: (
      <div className="flex items-center gap-4">
        <MdOutlineHelpCenter className="inline-block mr-2 text-3xl text-blue-500" />
        <h1 className="font-bold text-xl">
          When and where is the Rainwater Convention 2025 taking place?
        </h1>
        ,
      </div>
    ),
    children: (
      <p className="px-14 font-semibold text-[#4B5563]">
        The Rainwater Convention 2025 will be held on June 15-17, 2025, at the
        Vancouver Convention Centre in Vancouver, Canada. The event spans three
        full days with keynote sessions, workshops, and networking
        opportunities.
      </p>
    ),
  },
  {
    key: "3",
    label: (
      <div className="flex items-center gap-4">
        <MdOutlineHelpCenter className="inline-block mr-2 text-3xl text-blue-500" />
        <h1 className="font-bold text-xl">
          When and where is the Rainwater Convention 2025 taking place?
        </h1>
        ,
      </div>
    ),
    children: (
      <p className="px-14 font-semibold text-[#4B5563]">
        The Rainwater Convention 2025 will be held on June 15-17, 2025, at the
        Vancouver Convention Centre in Vancouver, Canada. The event spans three
        full days with keynote sessions, workshops, and networking
        opportunities.
      </p>
    ),
  },
  {
    key: "4",
    label: (
      <div className="flex items-center gap-4">
        <MdOutlineHelpCenter className="inline-block mr-2 text-3xl text-blue-500" />
        <h1 className="font-bold text-xl">
          When and where is the Rainwater Convention 2025 taking place?
        </h1>
        ,
      </div>
    ),
    children: (
      <p className="px-14 font-semibold text-[#4B5563]">
        The Rainwater Convention 2025 will be held on June 15-17, 2025, at the
        Vancouver Convention Centre in Vancouver, Canada. The event spans three
        full days with keynote sessions, workshops, and networking
        opportunities.
      </p>
    ),
  },
  {
    key: "5",
    label: (
      <div className="flex items-center gap-4">
        <MdOutlineHelpCenter className="inline-block mr-2 text-3xl text-blue-500" />
        <h1 className="font-bold text-xl">
          When and where is the Rainwater Convention 2025 taking place?
        </h1>
        ,
      </div>
    ),
    children: (
      <p className="px-14 font-semibold text-[#4B5563]">
        The Rainwater Convention 2025 will be held on June 15-17, 2025, at the
        Vancouver Convention Centre in Vancouver, Canada. The event spans three
        full days with keynote sessions, workshops, and networking
        opportunities.
      </p>
    ),
  },
];
const FAQ = () => {
  return (
    <div className="min-h-screen bg-secondary ">
      <SectionHead
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about the Rainwater Convention 2025"
      />

      <div className="max-w-5xl mx-auto py-12">
        <Collapse
          expandIconPosition={"end"}
          accordion
          items={items}
          className="faq-collapse ant-collapse-item ant-collapse-header ant-collapse-header ant-collapse-item-active"
        />
      </div>
    </div>
  );
};

export default FAQ;
