import { isExternalLink, removeLastSlash } from "@/UI/utils/url";
import { prefixClassUPC } from "@/UI/utils/generateUtilityClass";
import { NavStoreState } from "../../../store";
import {
  NavItemDef,
  NavItemDefId,
} from "../../../NavItem/NavItem/NavItem.types";
import { UseNavItemsParameters } from "./useNavItems";

export const defaultItemModel: Partial<NavItemDef> = {
  variant: "item",
  type: "root",
  externalTarget: "_blank",
  component: "div",
  slots: {},
  slotProps: {},
};
export const NAVIGATION_TREE_VIEW_ROOT_PARENT_ID =
  "__NAVIGATION_TREE_VIEW_ROOT_PARENT_ID__";

export const buildSiblingIndexes = (siblings: NavItemDefId[]) => {
  const siblingsIndexLookup: Record<NavItemDefId, number> = {};
  siblings.forEach((childId, index) => {
    siblingsIndexLookup[childId] = index;
  });
  return siblingsIndexLookup;
};

/**
 * Merges the item parent href(s) with children href(s).
 *
 * @param items - The items array.
 * @param href - The href prop to merge, [default=null].
 * @param parentId - The parent id, that forward to children, [default=null].
 * @returns Merged href items array with parentId.
 */
export function mergeHrefItemsWithParentId(
  items: readonly NavItemDef[],
  href: NavItemDefId | null = null,
  parentId: NavItemDefId | null = null,
): NavItemDef[] {
  return items.map((item): NavItemDef => {
    if (parentId || href || item?.href || item?.children) {
      const mergeHref =
        item?.href &&
        (href
          ? `${href}${removeLastSlash(item.href)}`
          : removeLastSlash(item.href));
      const resolvedHref =
        item?.href && isExternalLink(item?.href) ? item?.href : mergeHref;

      return {
        ...item,
        href: resolvedHref,
        parentId,
        ...(item?.children && {
          children: mergeHrefItemsWithParentId(
            item.children,
            resolvedHref,
            parentId ? `${parentId}:${item.id}` : item.id,
          ),
        }),
      } as NavItemDef;
    }

    return item;
  });
}

const treeViewIdErrors: ProcessNavItemsLookupsFunction["treeViewIdErrors"] = {
  onIdNull: (item, referenceName = "prop:") => {
    throw new Error(
      [
        `${prefixClassUPC}: The NavigationBar component requires all items to have a unique \`id\` property.`,
        "Alternatively, you can use the `getItemId` prop to specify a custom id for each item.",
        `An item was provided without id in the \`items\`. ${referenceName}`,
        JSON.stringify(item),
      ].join("\n"),
    );
  },
  onIdDuplicate: (id, referenceName = "prop:") => {
    throw new Error(
      [
        `${prefixClassUPC}: The NavigationBar component requires all items to have a unique \`id\` property.`,
        "Alternatively, you can use the `getItemId` prop to specify a custom id for each item.",
        `Two items were provided with the same id in the \`items\` "${id}". ${referenceName}`,
      ].join("\n"),
    );
  },
};

const checkId: ProcessNavItemsLookupsFunction["checkId"] = (
  id,
  item,
  itemModelLookup,
  referenceName = "prop:",
) => {
  if (id == null) treeViewIdErrors.onIdNull(item, referenceName);
  if (itemModelLookup[id] != null)
    treeViewIdErrors.onIdDuplicate(id, referenceName);
};

export const processNavItemsLookups: ProcessNavItemsLookupsFunction = ({
  items,
  initialParentId = null,
  ignoreChildren = false,
  getItemId,
}) => {
  const itemModelLookup: ProcessNavItemsLookupsReturnValue["itemModelLookup"] =
    {};
  const itemOrderedChildrenIdsLookup: ProcessNavItemsLookupsReturnValue["itemOrderedChildrenIdsLookup"] =
    {
      [NAVIGATION_TREE_VIEW_ROOT_PARENT_ID]: [],
    };
  const itemChildrenIndexesLookup: ProcessNavItemsLookupsReturnValue["itemChildrenIndexesLookup"] =
    {};

  const processItem = (item: NavItemDef, parentId: NavItemDefId | null) => {
    const resolveItem = { ...defaultItemModel, ...item };

    const id = getItemId ? getItemId(resolveItem) : resolveItem.id;

    checkId(id, resolveItem, itemModelLookup);
    itemModelLookup[id] = resolveItem;

    const parentIdWithDefault = parentId ?? NAVIGATION_TREE_VIEW_ROOT_PARENT_ID;
    if (!itemOrderedChildrenIdsLookup[parentIdWithDefault]) {
      itemOrderedChildrenIdsLookup[parentIdWithDefault] = [];
    }
    itemOrderedChildrenIdsLookup[parentIdWithDefault].push(id as NavItemDefId);

    if (!ignoreChildren && resolveItem?.children) {
      resolveItem.children?.forEach((child) =>
        processItem(child as NavItemDef, id),
      );
    }
  };

  items?.forEach((item) => processItem(item, initialParentId));

  Object.keys(itemOrderedChildrenIdsLookup).forEach((parentId) => {
    itemChildrenIndexesLookup[parentId] = buildSiblingIndexes(
      itemOrderedChildrenIdsLookup[parentId],
    );
  });

  return {
    itemModelLookup,
    itemOrderedChildrenIdsLookup,
    itemChildrenIndexesLookup,
  };
};

processNavItemsLookups.treeViewIdErrors = treeViewIdErrors;
processNavItemsLookups.checkId = checkId;

export interface ProcessNavItemsLookupsParameters
  extends Pick<UseNavItemsParameters, "getItemId"> {
  items: readonly NavItemDef[];
  /**
   * The initial parent id.
   */
  initialParentId?: NavItemDefId | null;
  /**
   * If it's true, the item children will be ignored.
   */
  ignoreChildren?: boolean;
}
export interface ProcessNavItemsLookupsReturnValue
  extends Pick<
    NavStoreState["treeView"]["items"],
    | "itemModelLookup"
    | "itemOrderedChildrenIdsLookup"
    | "itemChildrenIndexesLookup"
  > {}

interface ProcessNavItemsLookupsFunction {
  (
    parameters: ProcessNavItemsLookupsParameters,
  ): ProcessNavItemsLookupsReturnValue;
  /**
   * The id throw Errors.
   */
  treeViewIdErrors: {
    onIdNull: (item: NavItemDef, referenceName?: string) => void;
    onIdDuplicate: (id: NavItemDefId, referenceName?: string) => void;
  };
  /**
   * Use to verify the itemId.
   */
  checkId: (
    id: NavItemDefId,
    item: NavItemDef,
    itemModelLookup: Record<NavItemDefId, NavItemDef>,
    referenceName?: string,
  ) => void;
}
