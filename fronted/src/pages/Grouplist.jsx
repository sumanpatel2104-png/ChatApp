import React from "react";

function GroupList({
  groups,
  currentGroup,
  handleGroupClick,
  createGroup,
}) {
  return (
    <>
      {/* Create Group Button */}
      <div className="p-2 border-b">
        <button
          onClick={createGroup}
          className="w-full bg-green-500 text-white p-2 rounded"
        >
          + Create Group
        </button>
      </div>

      {/* Heading */}
      <div className="p-2 text-xs text-gray-500 border-b">
        Group Users
      </div>

      {/* Group List */}
      <div className="p-2 space-y-2">
        {groups && groups.length > 0 ? (
          groups.map((group) => (
            <div
              key={group.id}
              onClick={() => handleGroupClick(group)}
              className={`p-3 hover:bg-gray-100 cursor-pointer rounded ${
                currentGroup?.id === group.id
                  ? "bg-green-100"
                  : "bg-gray-50"
              }`}
            >
              👥 {group.name}
            </div>
          ))
        ) : (
          <p className="text-gray-400 text-sm">
            No groups available
          </p>
        )}
      </div>
    </>
  );
}

export default GroupList;