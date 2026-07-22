I think you've actually found the same design decision that MUI X uses, but your implementation differs in one very important place.

After reading your code, the problem is **not in `ignoreSetState()`**. The problem is that **your registered `propModel` never changes after the first render**.

---

## How MUI X actually works

When MUI registers a controlled state

```ts
apiRef.current.registerControlState({
  stateId,
  propModel,
  stateSelector,
  propOnChange,
  changeEvent,
});
```

people often think this stores the prop forever.

It doesn't.

Every render of the plugin they execute

```ts
registerControlState(...)
```

again.

Inside MUI

```ts
controlStateMapRef.current[stateId] = controlStateItem;
```

So every render

```
propModel
```

becomes

```
latest props
```

not the old one.

---

# In your code

Every render you do

```ts
navApiRef.current.registerControlState({
    changeEvent: eventName,
    stateId: key,
    stateSelector: ...
    propModel: props[key],
    propOnChange: ...
});
```

which is correct.

But then later

inside

```ts
useNavControlStateInitialization;
```

you do

```ts
const controlledStateMapRef = React.useRef(new Map());
```

and

```ts
if (!controlledStateMapRef.current.has(changeEventName)) {
  controlledStateMapRef.current.set(
    changeEventName,
    controlState.propModel !== undefined,
  );
}
```

Notice

you **only set it once**.

That means

Suppose

Initial render

```
density = "compact"
```

stored

```
controlledStateMapRef

density -> true
```

Later

```
density = "comfortable"
```

The map never updates.

---

## But this is NOT the biggest bug.

The bigger bug is here

```ts
const oldModel = controlState.stateSelector(navApiRef);
const newModel = controlState.stateSelector(apiRefWithNewState);
```

These should become equal very often.

You said

> mine never become true

That tells me something much more important.

---

# Your selector is returning NEW OBJECTS

For example

Suppose

```ts
navStateSelector(navApiRef, key);
```

is

```ts
return {
  ...state.navigationBar.navState,
};
```

or

```ts
return new Set(...)
```

or

```ts
return [...selected];
```

Then

```
oldModel !== newModel
```

every time.

MUI selectors NEVER create objects.

They always return references.

Example

```ts
state.columns.lookup;
```

not

```ts
{ ...state.columns.lookup }
```

---

## Check your selector

For example

```ts
navSelectedItemStateSelector;
```

If it does

```ts
return new Set(state.treeView.selection.selected);
```

then

```
old !== new
```

always.

It must instead return

```ts
return state.treeView.selection.selected;
```

exactly.

Same for

```
density

orientation

mode

width

height
```

Everything.

---

# Another difference

Your setter

```ts
setDensity(...)
```

does

```ts
state.navigationBar = {
    rootProps: {
        ...
    },
    navState: {
        ...
    }
}
```

which recreates

```
navigationBar
```

and

```
navState
```

every update.

MUI never recreates the whole subtree.

Instead

they do

```ts
state.density = value;
```

or

```ts
state.preferencePanel.open = true;
```

Immer already tracks changes.

So instead of

```ts
state.navigationBar = {
    rootProps: {
        ...
    },
    navState: {
        ...
    }
}
```

do

```ts
state.navigationBar.navState[key] = value;

state.navigationBar.rootProps.ownerState[key] = value;
```

No object replacement.

---

# Why density works in MUI

Suppose

```
prop

density="compact"
```

User later changes

```
density="comfortable"
```

React renders.

Plugin runs again.

Now

```
controlState.propModel

=
comfortable
```

not

```
compact
```

Then

your

```ts
useEffect(() => {
  setDensity(props.density);
}, [props.density]);
```

runs.

The new state equals the new prop.

Therefore

```
ignoreSetState = false
```

because

```
newSubState === propModel
```

MUI allows it.

---

# Why selection behaves differently

Selection is special.

Suppose parent passes

```tsx
selectionModel={{
    selected:["app"]
}}
```

Then inside

```ts
setItemSelection("label");
```

new state becomes

```
selected={"label"}
```

but

```
propModel

["app"]
```

still says

```
app
```

Therefore

```
newSubState !== propModel
```

MUI ignores the update.

Exactly as designed.

Then

when parent changes

```tsx
selectionModel={{
    selected:["label"]
}}
```

React rerenders.

Plugin re-registers.

Now

```
propModel

["label"]
```

matches.

The next synchronization succeeds.

---

# One more issue I noticed

You compare

```ts
newModel !== controlState.propModel;
```

For primitives this is fine.

For arrays

```
["app"] !== ["app"]
```

is always `true`.

For `Set`

```
new Set(["app"]) !== new Set(["app"])
```

is always `true`.

MUI avoids this by storing the **same reference** or by using model objects whose identity changes only when the controlled value truly changes.

For something like your `selectionModel.selected`, you should compare semantically (or normalize to a stable representation) instead of relying on `!==` if you're creating new arrays/Sets.

---

## I would investigate these four things in order:

1. **Verify every `stateSelector` returns existing references, never cloned objects, arrays, or `Set`s.**
2. **Mutate nested state with Immer instead of replacing entire objects like `navigationBar` and `navState`.**
3. **Make sure `registerControlState` is called on every render so `propModel` always reflects the latest props.**
4. **For controlled models that are arrays or `Set`s (like `selectionModel.selected`), don't rely on reference inequality if you're recreating them each render—either preserve references or compare them by value.**

From everything you've posted, **the first point is the one I'd check first**. The fact that `oldModel === newModel` "never becomes true" is the strongest indicator that one or more of your `stateSelector`s is returning freshly created values instead of stable references. Once those selectors return stable references, your control-state behavior will much more closely match MUI X.
