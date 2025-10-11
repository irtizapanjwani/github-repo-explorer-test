"use client";

import { useState, ChangeEvent, useMemo, useCallback } from "react";

export type Issue = {
  id: string;
  name: string;
  message: string;
  status: "open" | "resolved";
  numEvents: number;
  numUsers: number;
  value: number;
};

type CheckedState = {
  checked: boolean;
  backgroundColor: string;
};

type TableProps = {
  issues: Issue[];
};

// Constants extracted for better maintainability
const COLORS = {
  SELECTED_BG: "#eeeeee",
  DEFAULT_BG: "#ffffff",
} as const;

const CHECKBOX_ID = "custom-checkbox-selectDeselectAll";

/**
 * Helper function to calculate total selected value
 * Extracted to avoid duplication and improve readability
 */
const calculateTotalSelectedValue = (
  checkedStates: CheckedState[],
  issues: Issue[]
): number => {
  return checkedStates.reduce((sum, state, index) => {
    return state.checked ? sum + issues[index].value : sum;
  }, 0);
};

/**
 * Helper function to count open issues
 * Extracted to avoid duplication in multiple places
 */
const countOpenIssues = (issues: Issue[]): number => {
  return issues.filter(issue => issue.status === "open").length;
};

/**
 * Helper function to create initial checked state array
 * Extracted for better readability and reusability
 */
const createInitialCheckedState = (length: number): CheckedState[] => {
  return new Array(length).fill({
    checked: false,
    backgroundColor: COLORS.DEFAULT_BG,
  });
};

/**
 * Helper function to create checked state for select all operation
 * Extracted to reduce complexity in main handler
 */
const createSelectAllCheckedState = (issues: Issue[], isSelectAll: boolean): CheckedState[] => {
  if (!isSelectAll) {
    return createInitialCheckedState(issues.length);
  }

  return issues.map(issue => ({
    checked: issue.status === "open",
    backgroundColor: issue.status === "open" ? COLORS.SELECTED_BG : COLORS.DEFAULT_BG,
  }));
};

const IssuesTable = ({ issues }: TableProps) => {
  // Renamed state variables for better clarity
  const [rowCheckedStates, setRowCheckedStates] = useState<CheckedState[]>(
    createInitialCheckedState(issues.length)
  );
  const [isSelectAllChecked, setIsSelectAllChecked] = useState(false);
  const [totalSelectedValue, setTotalSelectedValue] = useState(0);

  // Memoized calculation of open issues count for performance
  const openIssuesCount = useMemo(() => countOpenIssues(issues), [issues]);

  /**
   * Updates the indeterminate state of the select-all checkbox
   * Extracted as separate function for better maintainability
   */
  const updateSelectAllCheckboxState = useCallback((selectedCount: number): void => {
    const selectAllCheckbox = document.getElementById(CHECKBOX_ID) as HTMLInputElement | null;
    
    if (!selectAllCheckbox) return;

    if (selectedCount === 0) {
      selectAllCheckbox.indeterminate = false;
      setIsSelectAllChecked(false);
    } else if (selectedCount > 0 && selectedCount < openIssuesCount) {
      selectAllCheckbox.indeterminate = true;
      setIsSelectAllChecked(false);
    } else if (selectedCount === openIssuesCount) {
      selectAllCheckbox.indeterminate = false;
      setIsSelectAllChecked(true);
    }
  }, [openIssuesCount]);

  /**
   * Handles individual row checkbox changes
   * Renamed and optimized for better performance and readability
   */
  const handleRowCheckboxChange = useCallback((rowIndex: number): void => {
    const updatedStates = rowCheckedStates.map((state, index) => {
      if (rowIndex === index) {
        const newChecked = !state.checked;
        return {
          ...state,
          checked: newChecked,
          backgroundColor: newChecked ? COLORS.SELECTED_BG : COLORS.DEFAULT_BG,
        };
      }
      return state;
    });

    setRowCheckedStates(updatedStates);

    // Calculate new total using extracted helper
    const newTotal = calculateTotalSelectedValue(updatedStates, issues);
    setTotalSelectedValue(newTotal);

    // Update select-all checkbox state
    updateSelectAllCheckboxState(newTotal);
  }, [rowCheckedStates, issues, updateSelectAllCheckboxState]);

  /**
   * Handles select/deselect all checkbox changes
   * Renamed and simplified for better maintainability
   */
  const handleSelectAllChange = useCallback((event: ChangeEvent<HTMLInputElement>): void => {
    const { checked: isSelectingAll } = event.target;

    // Use extracted helper to create new state
    const newCheckedStates = createSelectAllCheckedState(issues, isSelectingAll);
    setRowCheckedStates(newCheckedStates);

    // Calculate total using extracted helper
    const newTotal = calculateTotalSelectedValue(newCheckedStates, issues);
    setTotalSelectedValue(newTotal);
    
    setIsSelectAllChecked(isSelectingAll);
  }, [issues]);

  /**
   * Renders the status indicator with appropriate styling
   * Extracted as component for better reusability and readability
   */
  const StatusIndicator = ({ isOpen }: { isOpen: boolean }) => (
    <div className="flex items-center gap-2">
      <span 
        className={`inline-block w-[15px] h-[15px] rounded-full ${
          isOpen ? "bg-blue-600" : "bg-gray-400"
        }`} 
      />
      <span className={`font-medium ${isOpen ? "text-blue-700" : "text-gray-700"}`}>
        {isOpen ? "Open" : "Resolved"}
      </span>
    </div>
  );

  /**
   * Renders individual table row
   * Extracted for better readability and maintainability
   */
  const TableRow = ({ issue, index }: { issue: Issue; index: number }) => {
    const isIssueOpen = issue.status === "open";
    const isRowChecked = rowCheckedStates[index]?.checked || false;
    
    // Memoized row classes for performance
    const rowClassName = useMemo(() => {
      const baseClasses = "border-b border-gray-200";
      const interactiveClasses = isIssueOpen
        ? "cursor-pointer hover:bg-blue-50 text-black"
        : "text-gray-600 cursor-not-allowed";
      const selectedClass = isRowChecked ? "bg-blue-50" : "";
      
      return `${baseClasses} ${interactiveClasses} ${selectedClass}`;
    }, [isIssueOpen, isRowChecked]);

    const handleRowClick = isIssueOpen ? () => handleRowCheckboxChange(index) : undefined;

    return (
      <tr className={rowClassName} key={issue.id} onClick={handleRowClick}>
        <td className="py-6 pl-6">
          {isIssueOpen ? (
            <input
              className="w-5 h-5 cursor-pointer"
              type="checkbox"
              id={`custom-checkbox-${index}`}
              name={issue.name}
              value={issue.name}
              checked={isRowChecked}
              onChange={() => handleRowCheckboxChange(index)}
            />
          ) : (
            <input
              className="w-5 h-5 opacity-50"
              type="checkbox"
              disabled
            />
          )}
        </td>
        <td className="py-6">{issue.name}</td>
        <td className="py-6">{issue.message}</td>
        <td className="py-6">
          <StatusIndicator isOpen={isIssueOpen} />
        </td>
      </tr>
    );
  };

  return (
    <table className="w-full border-collapse shadow-lg">
      <thead>
        <tr className="border-2 border-gray-200">
          <th className="py-6 pl-6 text-left w-[48px]">
            <input
              className="w-5 h-5 cursor-pointer"
              type="checkbox"
              id={CHECKBOX_ID}
              name="select-deselect-all"
              value="select-deselect-all"
              checked={isSelectAllChecked}
              onChange={handleSelectAllChange}
            />
          </th>
          <th className="py-6 min-w-[8rem] text-left text-black">
            {totalSelectedValue > 0
              ? `Selected ${totalSelectedValue}`
              : "None selected"}
          </th>
          <th colSpan={2} />
        </tr>
        <tr className="border-2 border-gray-200">
          <th className="py-6 pl-6" />
          <th className="py-6 text-left font-medium text-black">Name</th>
          <th className="py-6 text-left font-medium text-black">Message</th>
          <th className="py-6 text-left font-medium text-black">Status</th>
        </tr>
      </thead>
      <tbody>
        {issues.map((issue, index) => (
          <TableRow key={issue.id} issue={issue} index={index} />
        ))}
      </tbody>
    </table>
  );
};

export default IssuesTable;
