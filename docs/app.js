(function(global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ?  factory(exports) :
  typeof define === 'function' && define.amd ? define(['exports'], factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, factory((global.FSRS = {})));
})(this, function(exports) {
Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
// \0rolldown/runtime.js
	var __defProp = Object.defineProperty;
	var __esmMin = (fn, res, err) => () => {
		if (err) throw err[0];
		try {
			return fn && (res = fn(fn = 0)), res;
		} catch (e) {
			throw err = [e], e;
		}
	};
	var __exportAll = (all, flags) => {
		let target = Object.setPrototypeOf({}, null);
		for (var name in all) {
			__defProp(target, name, {
				get: all[name],
				enumerable: true
			});
		}
		if (!(flags & 1)) {
			__defProp(target, Symbol.toStringTag, { value: "Module" });
		}
		return flags & 2 ? target : Object.preventExtensions(target);
	};

// \0@oxc-project+runtime@0.157.0/helpers/esm/typeof.js
	function _typeof(o) {
		"@babel/helpers - typeof";
		return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
			return typeof o;
		} : function(o) {
			return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
		}, _typeof(o);
	}
	var init_typeof = __esmMin((() => {}));

// \0@oxc-project+runtime@0.157.0/helpers/esm/toPrimitive.js
	function toPrimitive(t, e) {
		if ("object" != _typeof(t) || !t) return t;
		var r;
		if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
			var i = r.call(t, e || "default");
			if ("object" != _typeof(i)) return i;
			throw new TypeError("@@toPrimitive must return a primitive value.");
		}
		return ("string" === e ? String : Number)(t);
	}
	var init_toPrimitive = __esmMin((() => {
		init_typeof();
	}));

// \0@oxc-project+runtime@0.157.0/helpers/esm/toPropertyKey.js
	function toPropertyKey(t) {
		var i = toPrimitive(t, "string");
		return "symbol" == _typeof(i) ? i : i + "";
	}
	var init_toPropertyKey = __esmMin((() => {
		init_typeof();
		init_toPrimitive();
	}));

// \0@oxc-project+runtime@0.157.0/helpers/esm/defineProperty.js
	function _defineProperty(e, r, t) {
		return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
			value: t,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = t, e;
	}
	var init_defineProperty = __esmMin((() => {
		init_toPropertyKey();
	}));

// ../srs-kit/dist/esm/schema-DqIdTp8W.js
	function isObject$1(value) {
		return !!value && !Array.isArray(value) && typeof value === "object";
	}
	function isFiniteNumber(value) {
		return Number.isFinite(value);
	}
	function isFunction(fn) {
		return typeof fn === "function";
	}
	/**
	* Write an own data property without invoking a target setter.
	* The target must be a library-owned mutable ordinary record.
	*/
	function defineOwnDataField(target, key, value) {
		const record = target;
		if (key in target) {
			const existing = Object.getOwnPropertyDescriptor(target, key);
			if (existing && "value" in existing && existing.writable) {
				record[key] = value;
				return;
			}
		} else {
			const prototype = Object.getPrototypeOf(target);
			if (prototype === Object.prototype || prototype === null) {
				record[key] = value;
				return;
			}
		}
		Object.defineProperty(target, key, {
			value,
			writable: true,
			enumerable: true,
			configurable: true
		});
	}
	function assignObjectFields(target, source) {
		const fields = source;
		for (const key in fields) if (Object.hasOwn(fields, key)) defineOwnDataField(target, key, fields[key]);
	}
	/**
	* Shallow-copy own enumerable string and symbol values.
	* Later sources override earlier sources.
	*
	* This is a record merge, not a general-purpose Object.assign replacement.
	*/
	function assignEnumerableDataFields(target, ...sources) {
		for (const source of sources) {
			if (source == null) continue;
			const fields = Object(source);
			assignObjectFields(target, fields);
			for (const key of Object.getOwnPropertySymbols(fields)) {
				var _Object$getOwnPropert;
				if (!((_Object$getOwnPropert = Object.getOwnPropertyDescriptor(fields, key)) === null || _Object$getOwnPropert === void 0 ? void 0 : _Object$getOwnPropert.enumerable)) continue;
				defineOwnDataField(target, key, fields[key]);
			}
		}
		return target;
	}
	function isPromiseLike(value) {
		return "then" in value && typeof value.then === "function";
	}
	function validateSync(schema, input) {
		const result = schema["~standard"].validate(input);
		if (isPromiseLike(result)) {
			Promise.resolve(result).catch((error) => {
				console.error("Async Standard Schema validation rejected", error);
			});
			throw new TypeError("Async Standard Schema validation is not supported");
		}
		return result;
	}
	function defineSchema(validate) {
		return {
			"~standard": {
				version: 1,
				vendor: "@open-spaced-repetition/srs-kit",
				validate
			},
			parse(input) {
				const result = validate(input);
				if (result.issues) throw new SRSSchemaError(result.issues);
				return result.value;
			},
			safeParse(input) {
				const result = validate(input);
				if (result.issues) return {
					success: false,
					issues: result.issues
				};
				return {
					success: true,
					data: result.value
				};
			}
		};
	}
	function parse(schema, input) {
		const result = validateSync(schema, input);
		if (result.issues) throw new SRSSchemaError(result.issues);
		return result.value;
	}
	function isValidDate$1(value) {
		return value instanceof Date && value.getTime() !== 0 && Number.isFinite(value.getTime());
	}
	function createLazyIterable(keys, getValue) {
		return {
			map(callback) {
				return Array.from(this, (value) => callback(value));
			},
			[Symbol.iterator]() {
				let index = 0;
				const iterator = {
					next() {
						if (index >= keys.length) return {
							value: void 0,
							done: true
						};
						return {
							value: getValue(keys[index++]),
							done: false
						};
					},
					[Symbol.iterator]() {
						return iterator;
					}
				};
				return iterator;
			}
		};
	}
	function runMiddlewares(handlers, context, terminal) {
		if (handlers.length === 0) {
			terminal(context);
			return;
		}
		let index = -1;
		const dispatch = (nextIndex) => {
			if (nextIndex <= index) throw new Error("Middleware next() called multiple times");
			index = nextIndex;
			if (nextIndex >= handlers.length) {
				terminal(context);
				return;
			}
			const handler = handlers[nextIndex];
			if (!handler) {
				dispatch(nextIndex + 1);
				return;
			}
			handler(context, () => dispatch(nextIndex + 1));
		};
		dispatch(0);
	}
	var emptyRecordPrototype, SRSSchemaError, emptyObjectSchema, numberSchema, dateSchema, desiredRetentionSchema, elapsedDaysSchema, scheduledDaysSchema, fractionalDaysConfigSchema;
	var init_schema_DqIdTp8W = __esmMin((() => {
		init_defineProperty();
		emptyRecordPrototype = Object.freeze(Object.create(null));
		SRSSchemaError = class SRSSchemaError extends Error {
			constructor(issues) {
				var _Error, _Error$captureStackTr;
				super(issues.map((issue) => issue.message).join("\n"));
				_defineProperty(this, "issues", void 0);
				this.name = "SRSSchemaError";
				this.issues = issues;
				(_Error = Error) === null || _Error === void 0 || (_Error$captureStackTr = _Error.captureStackTrace) === null || _Error$captureStackTr === void 0 || _Error$captureStackTr.call(_Error, this, SRSSchemaError);
			}
		};
		emptyObjectSchema = defineSchema((value) => {
			if (!isObject$1(value) || Object.keys(value).length > 0) return { issues: [{ message: "Expected empty object" }] };
			return { value: {} };
		});
		numberSchema = defineSchema((value) => isFiniteNumber(value) ? { value } : { issues: [{ message: "Expected finite number" }] });
		dateSchema = defineSchema((value) => isValidDate$1(value) ? { value } : { issues: [{ message: "Expected valid Date" }] });
		desiredRetentionSchema = defineSchema((value) => isFiniteNumber(value) && value > 0 && value < 1 ? { value } : { issues: [{ message: "desiredRetention must be finite and in (0, 1)" }] });
		elapsedDaysSchema = defineSchema((value) => isFiniteNumber(value) && value >= 0 ? { value } : { issues: [{ message: "elapsedDays must be finite and non-negative" }] });
		scheduledDaysSchema = defineSchema((value) => isFiniteNumber(value) && value >= 0 ? { value } : { issues: [{ message: "scheduledDays must be finite and non-negative" }] });
		fractionalDaysConfigSchema = defineSchema((value) => {
			if (!isObject$1(value)) return { issues: [{ message: "Expected fractional days config" }] };
			const fractionalDays = value.fractionalDays === void 0 ? false : value.fractionalDays;
			if (typeof fractionalDays !== "boolean") return { issues: [{ message: "Expected fractionalDays to be a boolean" }] };
			return { value: { fractionalDays } };
		});
	}));

// \0@oxc-project+runtime@0.157.0/helpers/esm/objectSpread2.js
	function ownKeys(e, r) {
		var t = Object.keys(e);
		if (Object.getOwnPropertySymbols) {
			var o = Object.getOwnPropertySymbols(e);
			r && (o = o.filter(function(r) {
				return Object.getOwnPropertyDescriptor(e, r).enumerable;
			})), t.push.apply(t, o);
		}
		return t;
	}
	function _objectSpread2(e) {
		for (var r = 1; r < arguments.length; r++) {
			var t = null != arguments[r] ? arguments[r] : {};
			r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
				_defineProperty(e, r, t[r]);
			}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
				Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
			});
		}
		return e;
	}
	var init_objectSpread2 = __esmMin((() => {
		init_defineProperty();
	}));

// ../srs-kit/dist/esm/define-chrono-C3QDeBIF.js
	function defineChronoTimeNormalizer(validate) {
		return defineSchema(validate);
	}
	function resolveChronoTimeNormalizer(normalize) {
		if (typeof normalize === "function") return defineChronoTimeNormalizer(normalize);
		return normalize;
	}
	function defineChrono(definition) {
		var _definition$defaultVa;
		return {
			schema: _objectSpread2(_objectSpread2(_objectSpread2({ time: definition.schema.time }, definition.schema.config ? { config: definition.schema.config } : {}), definition.schema.card ? { card: definition.schema.card } : {}), definition.schema.revlog ? { revlog: definition.schema.revlog } : {}),
			normalize: resolveChronoTimeNormalizer(definition.normalize),
			defaultValue: (_definition$defaultVa = definition.defaultValue) !== null && _definition$defaultVa !== void 0 ? _definition$defaultVa : {},
			create: definition.create
		};
	}
	var init_define_chrono_C3QDeBIF = __esmMin((() => {
		init_schema_DqIdTp8W();
		init_objectSpread2();
	}));

// ../srs-kit/dist/esm/state-NPwq38gs.js
	var Rating, ratings, grades, ratingSchema, gradeSchema, State, states, stateSchema;
	var init_state_NPwq38gs = __esmMin((() => {
		init_schema_DqIdTp8W();
		Rating = Object.freeze({
			Manual: 0,
			Again: 1,
			Hard: 2,
			Good: 3,
			Easy: 4
		});
		ratings = Object.freeze([
			Rating.Manual,
			Rating.Again,
			Rating.Hard,
			Rating.Good,
			Rating.Easy
		]);
		grades = Object.freeze([
			Rating.Again,
			Rating.Hard,
			Rating.Good,
			Rating.Easy
		]);
		ratingSchema = defineSchema((value) => value === Rating.Manual || value === Rating.Again || value === Rating.Hard || value === Rating.Good || value === Rating.Easy ? { value } : { issues: [{ message: "Expected rating" }] });
		gradeSchema = defineSchema((value) => value === Rating.Again || value === Rating.Hard || value === Rating.Good || value === Rating.Easy ? { value } : { issues: [{ message: "Expected grade" }] });
		State = Object.freeze({
			New: 0,
			Learning: 1,
			Review: 2,
			Relearning: 3
		});
		states = Object.freeze([
			State.New,
			State.Learning,
			State.Review,
			State.Relearning
		]);
		stateSchema = defineSchema((value) => value === State.New || value === State.Learning || value === State.Review || value === State.Relearning ? { value } : { issues: [{ message: "Expected state" }] });
	}));

// ../srs-kit/dist/esm/middleware-DRu8gnqy.js
	function defineMiddleware(definition) {
		return definition;
	}
	var statsConfigSchema, statsFieldsSchema, schedulerStatsMiddleware;
	var init_middleware_DRu8gnqy = __esmMin((() => {
		init_state_NPwq38gs();
		init_schema_DqIdTp8W();
		statsConfigSchema = defineSchema((value) => {
			if (!isObject$1(value)) return { issues: [{ message: "Expected stats config object" }] };
			const { clearStatsOnForget } = value;
			if (clearStatsOnForget === void 0) return { value: { clearStatsOnForget: true } };
			if (typeof clearStatsOnForget !== "boolean") return { issues: [{ message: "Expected boolean clearStatsOnForget" }] };
			return { value: { clearStatsOnForget } };
		});
		statsFieldsSchema = defineSchema((value) => {
			if (!isObject$1(value)) return { issues: [{ message: "Expected stats object" }] };
			const { reps, lapses } = value;
			if (typeof reps !== "number" || !Number.isSafeInteger(reps) || reps < 0) return { issues: [{ message: "Expected non-negative integer reps" }] };
			if (typeof lapses !== "number" || !Number.isSafeInteger(lapses) || lapses < 0) return { issues: [{ message: "Expected non-negative integer lapses" }] };
			return { value: {
				reps,
				lapses
			} };
		});
		schedulerStatsMiddleware = defineMiddleware({
			name: Symbol("srs-kit.stats"),
			schema: {
				config: statsConfigSchema,
				card: statsFieldsSchema
			},
			defaultValue: { card(ctx) {
				if (ctx.operation === "forget" && ctx.config.clearStatsOnForget === false) {
					const card = ctx.input;
					return {
						reps: card.reps,
						lapses: card.lapses
					};
				}
				return {
					reps: 0,
					lapses: 0
				};
			} },
			handlers: {
				review(ctx, next) {
					next();
					const card = ctx.input.card;
					const previousState = card.state;
					const previousLapses = card.lapses;
					const isLapse = ctx.input.grade === Rating.Again && previousState === State.Review;
					ctx.result.card.reps = card.reps + 1;
					ctx.result.card.lapses = isLapse ? previousLapses + 1 : previousLapses;
				},
				rollback(ctx, next) {
					next();
					const card = ctx.input.card;
					const revlog = ctx.input.revlog;
					const isLapse = revlog.rating === Rating.Again && revlog.state === State.Review;
					ctx.result.card.reps = Math.max(0, card.reps - 1);
					ctx.result.card.lapses = Math.max(0, card.lapses - (isLapse ? 1 : 0));
				}
			}
		});
	}));

// ../srs-kit/dist/esm/model/index.js
	function defineModel(definition) {
		return definition;
	}
	var init_model$6 = __esmMin((() => {}));

// ../srs-kit/dist/esm/status-aJAVjOeP.js
	var scheduleStatuses, scheduleStatusSchema;
	var init_status_aJAVjOeP = __esmMin((() => {
		init_schema_DqIdTp8W();
		scheduleStatuses = Object.freeze([
			"new",
			"learning",
			"review"
		]);
		scheduleStatusSchema = defineSchema((value) => value === "new" || value === "learning" || value === "review" ? { value } : { issues: [{ message: "Expected schedule status" }] });
	}));

// \0@oxc-project+runtime@0.157.0/helpers/esm/objectWithoutPropertiesLoose.js
	function _objectWithoutPropertiesLoose(r, e) {
		if (null == r) return {};
		var t = {};
		for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
			if (-1 !== e.indexOf(n)) continue;
			t[n] = r[n];
		}
		return t;
	}
	var init_objectWithoutPropertiesLoose = __esmMin((() => {}));

// \0@oxc-project+runtime@0.157.0/helpers/esm/objectWithoutProperties.js
	function _objectWithoutProperties(e, t) {
		if (null == e) return {};
		var o, r, i = _objectWithoutPropertiesLoose(e, t);
		if (Object.getOwnPropertySymbols) {
			var n = Object.getOwnPropertySymbols(e);
			for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
		}
		return i;
	}
	var init_objectWithoutProperties = __esmMin((() => {
		init_objectWithoutPropertiesLoose();
	}));

// ../srs-kit/dist/esm/scheduler-B7ow3Zw2.js
	function getAttachedValue(target, key) {
		return target[key];
	}
	function rememberAttachedValue(target, key, value) {
		Object.defineProperty(target, key, {
			value,
			writable: false,
			enumerable: false,
			configurable: false
		});
		return target;
	}
	function createSchedulerSchema(ctx) {
		const { model, chrono, middlewares } = ctx;
		const modelConfigSchema = model.schema.config;
		const chronoSchema = chrono.schema;
		const chronoConfigSchema = chronoSchema.config;
		const chronoCardSchema = chronoSchema.card;
		const chronoRevlogSchema = chronoSchema.revlog;
		const middlewareConfigSchemas = [];
		const middlewareCardInitInputSchemas = [];
		const middlewareCardSchemas = [];
		const middlewareRevlogSchemas = [];
		for (const middleware of middlewares) {
			const schema = middleware.schema;
			if (!schema) continue;
			if (schema.config) middlewareConfigSchemas.push(schema.config);
			if (schema.cardInitInput) middlewareCardInitInputSchemas.push(schema.cardInitInput);
			if (schema.card) middlewareCardSchemas.push(schema.card);
			if (schema.revlog) middlewareRevlogSchemas.push(schema.revlog);
		}
		const scheduleStatusSchema = defineSchema((value) => {
			if (typeof value !== "string") return { issues: [{ message: "Expected scheduleStatus string" }] };
			let isKnownStatus = scheduleStatuses.includes(value);
			for (const middleware of middlewares) {
				var _middleware$scheduleS;
				if (isKnownStatus) break;
				isKnownStatus = ((_middleware$scheduleS = middleware.scheduleStatus) === null || _middleware$scheduleS === void 0 ? void 0 : _middleware$scheduleS.includes(value)) === true;
			}
			if (!isKnownStatus) return { issues: [{ message: "Expected known scheduleStatus" }] };
			return { value };
		});
		const parseCoreFields = (fields, options) => {
			const scheduleStatus = validateSync(scheduleStatusSchema, fields.scheduleStatus);
			if (scheduleStatus.issues) return scheduleStatus;
			const state = validateSync(stateSchema, fields.state);
			if (state.issues) return state;
			if (!(options === null || options === void 0 ? void 0 : options.rating)) return { value: {
				state: state.value,
				scheduleStatus: scheduleStatus.value
			} };
			const rating = validateSync(gradeSchema, fields.rating);
			if (rating.issues) return rating;
			return { value: {
				state: state.value,
				scheduleStatus: scheduleStatus.value,
				rating: rating.value
			} };
		};
		return {
			config: defineSchema((value) => {
				if (!isObject$1(value)) return { issues: [{ message: "Expected scheduler config object" }] };
				const modelResult = validateSync(modelConfigSchema, value);
				if (modelResult.issues) return modelResult;
				const result = {};
				assignObjectFields(result, modelResult.value);
				if (chronoConfigSchema) {
					const chronoResult = validateSync(chronoConfigSchema, value);
					if (chronoResult.issues) return chronoResult;
					assignObjectFields(result, chronoResult.value);
				}
				for (const schema of middlewareConfigSchemas) {
					const middlewareResult = validateSync(schema, value);
					if (middlewareResult.issues) return middlewareResult;
					assignObjectFields(result, middlewareResult.value);
				}
				return { value: rememberAttachedValue(result, parsedModelConfigSymbol, modelResult.value) };
			}),
			cardInitInput: defineSchema((value) => {
				var _ref, _combinedFields2;
				if (!isObject$1(value)) return { issues: [{ message: "Expected card init input object" }] };
				const { now } = value, middlewareValue = _objectWithoutProperties(value, _excluded);
				let firstMiddlewareFields;
				let combinedFields;
				for (const schema of middlewareCardInitInputSchemas) {
					var _combinedFields;
					const middlewareResult = validateSync(schema, middlewareValue);
					if (middlewareResult.issues) return middlewareResult;
					const fields = middlewareResult.value;
					if (firstMiddlewareFields === void 0) {
						firstMiddlewareFields = fields;
						continue;
					}
					(_combinedFields = combinedFields) !== null && _combinedFields !== void 0 || (combinedFields = _objectSpread2({}, firstMiddlewareFields));
					assignObjectFields(combinedFields, fields);
				}
				return { value: {
					input: (_ref = (_combinedFields2 = combinedFields) !== null && _combinedFields2 !== void 0 ? _combinedFields2 : firstMiddlewareFields) !== null && _ref !== void 0 ? _ref : {},
					now
				} };
			}),
			card: defineSchema((value) => {
				if (!isObject$1(value)) return { issues: [{ message: "Expected card object" }] };
				const modelResult = validateSync(model.schema.memoryState, value);
				if (modelResult.issues) return modelResult;
				const memoryState = modelResult.value;
				const card = _objectSpread2({}, memoryState);
				if (chronoCardSchema) {
					const chronoCard = validateSync(chronoCardSchema, value);
					if (chronoCard.issues) return chronoCard;
					assignEnumerableDataFields(card, chronoCard.value);
				}
				const coreFields = parseCoreFields(value);
				if (coreFields.issues) return coreFields;
				card.state = coreFields.value.state;
				card.scheduleStatus = coreFields.value.scheduleStatus;
				for (const schema of middlewareCardSchemas) {
					const middlewareCard = validateSync(schema, value);
					if (middlewareCard.issues) return middlewareCard;
					assignEnumerableDataFields(card, middlewareCard.value);
				}
				return { value: rememberAttachedValue(card, parsedCardMemoryStateSymbol, memoryState) };
			}),
			revlog: defineSchema((value) => {
				if (!isObject$1(value)) return { issues: [{ message: "Expected revlog object" }] };
				const modelResult = validateSync(model.schema.memoryState, value);
				if (modelResult.issues) return modelResult;
				const result = modelResult.value;
				if (chronoRevlogSchema) {
					const chronoRevlog = validateSync(chronoRevlogSchema, value);
					if (chronoRevlog.issues) return chronoRevlog;
					assignEnumerableDataFields(result, chronoRevlog.value);
				}
				const coreFields = parseCoreFields(value, { rating: true });
				if (coreFields.issues) return coreFields;
				result.scheduleStatus = coreFields.value.scheduleStatus;
				result.rating = coreFields.value.rating;
				result.state = coreFields.value.state;
				for (const schema of middlewareRevlogSchemas) {
					const middlewareRevlog = validateSync(schema, value);
					if (middlewareRevlog.issues) return middlewareRevlog;
					assignEnumerableDataFields(result, middlewareRevlog.value);
				}
				return { value: result };
			}),
			scheduleStatus: scheduleStatusSchema
		};
	}
	function resolveChronoDefault(value) {
		return isFunction(value) ? value : void 0;
	}
	function createSchedulerDefaultValue(ctx) {
		var _chrono$defaultValue;
		const { model, chrono, middlewares } = ctx;
		const chronoCardDefault = resolveChronoDefault((_chrono$defaultValue = chrono.defaultValue) === null || _chrono$defaultValue === void 0 ? void 0 : _chrono$defaultValue.card);
		const cardDefaults = middlewares.map((middleware) => {
			var _middleware$defaultVa;
			return (_middleware$defaultVa = middleware.defaultValue) === null || _middleware$defaultVa === void 0 ? void 0 : _middleware$defaultVa.card;
		}).filter(isFunction);
		return { newCard(defaultValue, time) {
			const { config } = defaultValue;
			const card = Object.assign(Object.create(emptyRecordPrototype), model.defaultValue.memoryState({ config }));
			card.state = State.New;
			card.scheduleStatus = "new";
			if (chronoCardDefault) Object.assign(card, chronoCardDefault({
				config,
				time,
				previous: null
			}));
			for (const getDefaults of cardDefaults) Object.assign(card, getDefaults(defaultValue));
			return Object.setPrototypeOf(card, Object.prototype);
		} };
	}
	function flattenMiddlewares(node) {
		if (!node) return emptyMiddlewares;
		const middlewares = new Array(node.length);
		let index = node.length;
		for (let current = node; current; current = current.parent) middlewares[--index] = current.middleware;
		return middlewares;
	}
	function defineScheduler(definition) {
		const { model, chrono } = definition;
		function build(node) {
			let middlewares;
			let defaultValue;
			let schedulerSchema;
			let initialized = false;
			const getMiddlewares = () => {
				var _middlewares;
				(_middlewares = middlewares) !== null && _middlewares !== void 0 || (middlewares = flattenMiddlewares(node));
				return middlewares;
			};
			const scheduler = {
				name: model.name,
				modelDef: model,
				chronoDef: chrono,
				get defaultValue() {
					var _defaultValue;
					(_defaultValue = defaultValue) !== null && _defaultValue !== void 0 || (defaultValue = createSchedulerDefaultValue({
						model,
						chrono,
						middlewares: getMiddlewares()
					}));
					return defaultValue;
				},
				get schema() {
					var _schedulerSchema;
					(_schedulerSchema = schedulerSchema) !== null && _schedulerSchema !== void 0 || (schedulerSchema = createSchedulerSchema({
						model,
						chrono,
						middlewares: getMiddlewares()
					}));
					return schedulerSchema;
				},
				create(ctx) {
					if (!initialized) {
						schedulerSchema = scheduler.schema;
						defaultValue = scheduler.defaultValue;
						initialized = true;
					}
					return new BaseScheduler({
						model,
						chrono,
						schema: schedulerSchema,
						defaultValue,
						middlewares,
						config: ctx.config
					});
				},
				use(...added) {
					var _node$length;
					if (added.length === 0) return scheduler;
					let child = node;
					let length = (_node$length = node === null || node === void 0 ? void 0 : node.length) !== null && _node$length !== void 0 ? _node$length : 0;
					for (const middleware of added) child = {
						parent: child,
						middleware,
						length: ++length
					};
					return build(child);
				}
			};
			return scheduler;
		}
		return build();
	}
	var _excluded, parsedModelConfigSymbol, parsedCardMemoryStateSymbol, DEFAULT_DESIRED_RETENTION, FORWARD_PREPARE_OPTIONS, ReviewInput, BaseScheduler, emptyMiddlewares;
	var init_scheduler_B7ow3Zw2 = __esmMin((() => {
		init_state_NPwq38gs();
		init_status_aJAVjOeP();
		init_schema_DqIdTp8W();
		init_objectWithoutProperties();
		init_objectSpread2();
		init_defineProperty();
		_excluded = ["now"];
		parsedModelConfigSymbol = Symbol("parsedModelConfig");
		parsedCardMemoryStateSymbol = Symbol("parsedCardMemoryState");
		DEFAULT_DESIRED_RETENTION = .9;
		FORWARD_PREPARE_OPTIONS = { freezeCard: false };
		ReviewInput = class {
			constructor(input) {
				_defineProperty(this, "input", void 0);
				this.input = input;
			}
			get card() {
				return this.input.card;
			}
			set card(_value) {
				throw new Error("Review input card cannot be changed");
			}
			get grade() {
				return this.input.grade;
			}
			set grade(_value) {
				throw new Error("Review input grade cannot be changed");
			}
			get now() {
				return this.input.now;
			}
			set now(_value) {
				throw new Error("Review input now cannot be changed");
			}
		};
		BaseScheduler = class {
			constructor(ctx) {
				_defineProperty(this, "config", void 0);
				_defineProperty(this, "model", void 0);
				_defineProperty(this, "chrono", void 0);
				_defineProperty(this, "schedulerDefinition", void 0);
				_defineProperty(this, "defaultValue", void 0);
				_defineProperty(this, "schema", void 0);
				_defineProperty(this, "nextIntervalHandlers", void 0);
				_defineProperty(this, "reviewHandlers", void 0);
				_defineProperty(this, "reviewIntervalHandlers", void 0);
				_defineProperty(this, "rollbackHandlers", void 0);
				_defineProperty(this, "createNewCard", (options) => {
					const { now, input } = parse(this.schema.cardInitInput, options === void 0 ? {} : options);
					return this.defaultValue.newCard({
						operation: "newCard",
						config: this.config,
						input
					}, this.parseNow(now));
				});
				_defineProperty(this, "newCard", this.createNewCard);
				_defineProperty(
					this,
					/**
					* Replays a review history and returns the card and revlog produced by each
					* review.
					*
					* The history is consumed as given: it must already be sorted by review time
					* and must not contain manual ratings.
					*/
					"forward",
					(input) => {
						const { history } = input;
						if (history.length === 0) return [];
						const results = new Array(history.length);
						const initialCard = input.initialCard == null ? this.createNewCard({ now: history[0].reviewTime }) : input.initialCard;
						let card = parse(this.schema.card, initialCard);
						for (let index = 0; index < history.length; index++) {
							const review = history[index];
							const now = review.reviewTime;
							const prepared = this.prepareParsedReview(card, now, FORWARD_PREPARE_OPTIONS);
							const result = this.parseReviewResult(this.runReview(prepared, review.rating, now));
							results[index] = result;
							card = result.card;
						}
						return results;
					}
				);
				_defineProperty(this, "forget", (input) => {
					const card = parse(this.schema.card, input.card);
					const now = this.parseNow(input.now);
					return this.defaultValue.newCard({
						operation: "forget",
						config: this.config,
						input: card
					}, now);
				});
				_defineProperty(this, "nextInterval", (memoryState, desiredRetention, context) => {
					const grade = parse(gradeSchema, context.grade);
					const elapsedDays = parse(elapsedDaysSchema, context.elapsedDays);
					const retention = parse(desiredRetentionSchema, desiredRetention);
					const card = Object.freeze(parse(this.schema.card, context.card));
					const _memoryState = getAttachedValue(card, parsedCardMemoryStateSymbol);
					if (!_memoryState) throw new Error("Parsed scheduler card is missing model memory state");
					const nextMemoryState = parse(this.schedulerDefinition.model.schema.memoryState, memoryState);
					const candidate = this.createCandidate(_memoryState, elapsedDays, void 0, [grade, nextMemoryState], retention);
					const ctx = {
						instance: this,
						config: this.config,
						input: Object.freeze({
							card,
							grade,
							desiredRetention: retention
						}),
						elapsedDays,
						scheduledDays: void 0,
						candidate
					};
					runMiddlewares(this.nextIntervalHandlers, ctx, (ctx) => {
						var _ctx$scheduledDays;
						const memoryState = ctx.candidate.step(ctx.input.grade);
						(_ctx$scheduledDays = ctx.scheduledDays) !== null && _ctx$scheduledDays !== void 0 || (ctx.scheduledDays = ctx.candidate.nextInterval(memoryState, parse(desiredRetentionSchema, ctx.candidate.desiredRetention[ctx.input.grade])));
					});
					return parse(scheduledDaysSchema, ctx.scheduledDays);
				});
				_defineProperty(this, "review", (input) => {
					const { card: inputCard, grade: inputGrade } = input;
					const grade = parse(gradeSchema, inputGrade);
					const now = this.parseNow(input.now);
					const prepared = this.prepareReview(inputCard, now);
					return this.parseReviewResult(this.runReview(prepared, grade, now));
				});
				_defineProperty(this, "preview", (input) => {
					const inputCard = input.card;
					const now = this.parseNow(input.now);
					const prepared = this.prepareReview(inputCard, now);
					return createLazyIterable(grades, (grade) => {
						const { card, revlog } = this.parseReviewResult(this.runReview(prepared, grade, now));
						return {
							grade,
							card,
							revlog
						};
					});
				});
				_defineProperty(this, "rollback", (input) => {
					const { card: inputCard, revlog: inputRevlog } = input;
					const revlog = parse(this.schema.revlog, inputRevlog);
					const card = parse(this.schema.card, inputCard);
					const ctx = {
						instance: this,
						config: this.config,
						input: {
							card: Object.freeze(card),
							revlog: Object.freeze(revlog)
						},
						result: { card: {} }
					};
					runMiddlewares(this.rollbackHandlers, ctx, (ctx) => this.finalizeRollback(ctx));
					this.applyRollbackChronoDefaults(ctx.result, revlog);
					return parse(this.schema.card, ctx.result.card);
				});
				const { model, chrono, schema, defaultValue, middlewares = [] } = ctx;
				this.schedulerDefinition = Object.freeze({
					model,
					chrono
				});
				this.schema = schema;
				this.defaultValue = defaultValue;
				const config = parse(schema.config, ctx.config);
				this.config = config;
				this.model = model.create({
					config: getAttachedValue(config, parsedModelConfigSymbol),
					bypass: true
				});
				this.chrono = Reflect.apply(chrono.create, chrono, [{ config }]);
				this.nextIntervalHandlers = middlewares.map((middleware) => {
					var _middleware$handlers;
					return (_middleware$handlers = middleware.handlers) === null || _middleware$handlers === void 0 ? void 0 : _middleware$handlers.nextInterval;
				});
				this.reviewHandlers = middlewares.map((middleware) => {
					var _middleware$handlers2;
					return (_middleware$handlers2 = middleware.handlers) === null || _middleware$handlers2 === void 0 ? void 0 : _middleware$handlers2.review;
				});
				this.reviewIntervalHandlers = this.reviewHandlers.flatMap((handler, index) => [handler, this.nextIntervalHandlers[index]]);
				this.rollbackHandlers = middlewares.map((middleware) => {
					var _middleware$handlers3;
					return (_middleware$handlers3 = middleware.handlers) === null || _middleware$handlers3 === void 0 ? void 0 : _middleware$handlers3.rollback;
				});
			}
			get definition() {
				return this.schedulerDefinition;
			}
			prepareReview(inputCard, now) {
				const parsedCard = parse(this.schema.card, inputCard);
				return this.prepareParsedReview(parsedCard, now);
			}
			prepareParsedReview(parsedCard, now, { freezeCard = true } = {}) {
				var _time$previous;
				const memoryState = getAttachedValue(parsedCard, parsedCardMemoryStateSymbol);
				if (!memoryState) throw new Error("Parsed scheduler card is missing model memory state");
				const card = freezeCard ? Object.freeze(parsedCard) : parsedCard;
				const time = parse(this.schedulerDefinition.chrono.normalize, {
					card,
					time: now
				});
				const _elapsedDays = card.state === State.New ? 0 : this.chrono.difference((_time$previous = time.previous) !== null && _time$previous !== void 0 ? _time$previous : time.current, now);
				const elapsedDays = elapsedDaysSchema.parse(_elapsedDays);
				const retrievability = this.model.forgettingCurve(memoryState, elapsedDays);
				return {
					card,
					time,
					elapsedDays,
					memoryState,
					retrievability,
					candidate: this.createCandidate(memoryState, elapsedDays, retrievability)
				};
			}
			createCandidate(memoryState, elapsedDays, retrievability, initial, desiredRetention = DEFAULT_DESIRED_RETENTION) {
				const memoryStateByGrade = new Map(initial ? [initial] : void 0);
				const gradeByMemoryState = /* @__PURE__ */ new Map();
				const step = (grade) => {
					let nextMemoryState = memoryStateByGrade.get(grade);
					if (nextMemoryState === void 0) {
						var _retrievability;
						(_retrievability = retrievability) !== null && _retrievability !== void 0 || (retrievability = this.model.forgettingCurve(memoryState, elapsedDays));
						nextMemoryState = this.model.step({
							memoryState,
							rating: grade,
							elapsedDays,
							retrievability
						});
						memoryStateByGrade.set(grade, nextMemoryState);
					}
					gradeByMemoryState.set(nextMemoryState, grade);
					return nextMemoryState;
				};
				const findGrade = (nextMemoryState) => gradeByMemoryState.get(nextMemoryState);
				const intervalCache = /* @__PURE__ */ new Map();
				const nextInterval = (nextMemoryState, desiredRetention) => {
					let inner = intervalCache.get(nextMemoryState);
					if (inner) {
						const cached = inner.get(desiredRetention);
						if (cached !== void 0) return cached;
					} else {
						inner = /* @__PURE__ */ new Map();
						intervalCache.set(nextMemoryState, inner);
					}
					const value = this.model.nextInterval(nextMemoryState, desiredRetention);
					inner.set(desiredRetention, value);
					return value;
				};
				return {
					desiredRetention: {
						[Rating.Again]: desiredRetention,
						[Rating.Hard]: desiredRetention,
						[Rating.Good]: desiredRetention,
						[Rating.Easy]: desiredRetention
					},
					step,
					findGrade,
					nextInterval
				};
			}
			runReview(prepared, grade, now) {
				const ctx = {
					instance: this,
					config: this.config,
					input: new ReviewInput({
						card: prepared.card,
						grade,
						now
					}),
					elapsedDays: prepared.elapsedDays,
					retrievability: prepared.retrievability,
					scheduledDays: void 0,
					candidate: prepared.candidate,
					result: {
						card: {},
						revlog: {}
					}
				};
				runMiddlewares(this.reviewIntervalHandlers, ctx, (ctx) => {
					var _ctx$scheduledDays2;
					const memoryState = ctx.candidate.step(ctx.input.grade);
					(_ctx$scheduledDays2 = ctx.scheduledDays) !== null && _ctx$scheduledDays2 !== void 0 || (ctx.scheduledDays = ctx.candidate.nextInterval(memoryState, parse(desiredRetentionSchema, ctx.candidate.desiredRetention[ctx.input.grade])));
					this.finalizeReview(prepared, ctx, memoryState);
				});
				this.applyReviewChronoDefaults(prepared, ctx);
				return ctx.result;
			}
			parseReviewResult(result) {
				return {
					card: parse(this.schema.card, result.card),
					revlog: parse(this.schema.revlog, result.revlog)
				};
			}
			finalizeReview(prepared, ctx, newMemoryState) {
				const { memoryState } = prepared;
				const { grade } = ctx.input;
				const result = ctx.result;
				assignEnumerableDataFields(result.card, newMemoryState, {
					state: State.Review,
					scheduleStatus: "review"
				});
				assignEnumerableDataFields(result.revlog, memoryState, {
					rating: grade,
					state: prepared.card.state,
					scheduleStatus: prepared.card.scheduleStatus
				});
				return result;
			}
			finalizeRollback(ctx) {
				const result = ctx.result;
				const revlog = ctx.input.revlog;
				assignEnumerableDataFields(result.card, parse(this.schedulerDefinition.model.schema.memoryState, revlog));
				result.card.state = revlog.state;
				result.card.scheduleStatus = revlog.scheduleStatus;
				return result.card;
			}
			applyReviewChronoDefaults(prepared, ctx) {
				var _this$schedulerDefini, _this$schedulerDefini2;
				const { result, scheduledDays, input: { now } } = ctx;
				if (scheduledDays === void 0) throw new Error("Expected scheduledDays after review middleware");
				const chronoCardDefault = (_this$schedulerDefini = this.schedulerDefinition.chrono.defaultValue) === null || _this$schedulerDefini === void 0 ? void 0 : _this$schedulerDefini.card;
				if (chronoCardDefault) assignEnumerableDataFields(result.card, chronoCardDefault({
					config: this.config,
					time: this.chrono.add(now, scheduledDays),
					previous: now
				}));
				const chronoRevlogDefault = (_this$schedulerDefini2 = this.schedulerDefinition.chrono.defaultValue) === null || _this$schedulerDefini2 === void 0 ? void 0 : _this$schedulerDefini2.revlog;
				if (chronoRevlogDefault) assignEnumerableDataFields(result.revlog, chronoRevlogDefault({
					config: this.config,
					time: prepared.time.current,
					previous: {
						previous: prepared.time.previous,
						current: now
					}
				}));
			}
			applyRollbackChronoDefaults(result, revlog) {
				var _this$schedulerDefini3, _this$schedulerDefini4;
				if (!this.schedulerDefinition.chrono.schema.card) return;
				const normalizedTime = parse(this.schedulerDefinition.chrono.normalize, { revlog });
				const isNew = revlog.state === State.New;
				const cardFields = (_this$schedulerDefini3 = this.schedulerDefinition.chrono.defaultValue) === null || _this$schedulerDefini3 === void 0 || (_this$schedulerDefini4 = _this$schedulerDefini3.card) === null || _this$schedulerDefini4 === void 0 ? void 0 : _this$schedulerDefini4.call(_this$schedulerDefini3, {
					config: this.config,
					previous: isNew ? null : normalizedTime.previous,
					time: normalizedTime.current
				});
				if (cardFields) assignEnumerableDataFields(result.card, cardFields);
			}
			parseNow(now) {
				return now === void 0 ? this.chrono.now() : parse(this.schedulerDefinition.chrono.schema.time, now);
			}
		};
		emptyMiddlewares = [];
	}));

// ../srs-kit/dist/esm/index.js
	var init_esm = __esmMin((() => {
		init_schema_DqIdTp8W();
		init_define_chrono_C3QDeBIF();
		init_middleware_DRu8gnqy();
		init_state_NPwq38gs();
		init_model$6();
		init_scheduler_B7ow3Zw2();
	}));

// ../srs-kit/dist/esm/chrono/date/index.js
init_esm();
	init_define_chrono_C3QDeBIF();
	init_schema_DqIdTp8W();
	const MS_PER_DAY$1 = 864e5;
	function isValidDate(value) {
		return dateSchema.safeParse(value).success;
	}
	function invalidDateFields() {
		return { issues: [{ message: "Expected valid Date fields" }] };
	}
	const dateCardFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value) || !("dueAt" in value)) return invalidDateFields();
		const { dueAt, lastReviewAt } = value;
		if (!isValidDate(dueAt)) return invalidDateFields();
		if (lastReviewAt !== void 0 && lastReviewAt !== null && !isValidDate(lastReviewAt)) return invalidDateFields();
		return { value: {
			dueAt,
			lastReviewAt: lastReviewAt !== void 0 ? lastReviewAt : null
		} };
	});
	const dateRevlogFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value) || !("reviewTime" in value)) return invalidDateFields();
		const card = dateCardFieldsSchema["~standard"].validate(value);
		if (card.issues) return card;
		const { reviewTime } = value;
		if (!isValidDate(reviewTime)) return invalidDateFields();
		const revlog = card.value;
		revlog.reviewTime = reviewTime;
		return { value: revlog };
	});
	const differenceByMode$1 = {
		elapsed: elapsedUtcDays,
		calendar: dateDiffInDays$1
	};
	const dateChrono = defineChrono({
		schema: {
			config: fractionalDaysConfigSchema,
			card: dateCardFieldsSchema,
			revlog: dateRevlogFieldsSchema,
			time: dateSchema
		},
		normalize(value) {
			if (!isObject$1(value)) return { issues: [{ message: "Expected valid Date fields" }] };
			if ("card" in value) {
				const card = dateCardFieldsSchema["~standard"].validate(value.card);
				if (card.issues) return card;
				const time = dateSchema["~standard"].validate(value.time);
				if (time.issues) return time;
				return { value: {
					previous: card.value.lastReviewAt,
					current: card.value.dueAt
				} };
			}
			const revlog = dateRevlogFieldsSchema["~standard"].validate(value.revlog);
			if (revlog.issues) return revlog;
			return { value: {
				previous: revlog.value.lastReviewAt,
				current: revlog.value.dueAt
			} };
		},
		defaultValue: {
			card({ previous, time }) {
				return {
					dueAt: time,
					lastReviewAt: previous !== null && previous !== void 0 ? previous : null
				};
			},
			revlog({ time, previous }) {
				var _previous$previous, _previous$current;
				return {
					dueAt: time,
					lastReviewAt: (_previous$previous = previous === null || previous === void 0 ? void 0 : previous.previous) !== null && _previous$previous !== void 0 ? _previous$previous : null,
					reviewTime: (_previous$current = previous === null || previous === void 0 ? void 0 : previous.current) !== null && _previous$current !== void 0 ? _previous$current : time
				};
			}
		},
		create({ config }) {
			const differenceMode = config.fractionalDays ? "elapsed" : "calendar";
			const difference = differenceByMode$1[differenceMode];
			return {
				now: now$2,
				compare: compare$1,
				difference,
				add: add$1
			};
		}
	});
	const now$2 = () => /* @__PURE__ */ new Date();
	const compare$1 = (left, right) => {
		const leftTime = left.getTime();
		const rightTime = right.getTime();
		return leftTime < rightTime ? -1 : leftTime > rightTime ? 1 : 0;
	};
	const add$1 = (from, days) => new Date(from.getTime() + days * MS_PER_DAY$1);
	/** Elapsed UTC time in fixed 24-hour days, independent of calendar boundaries. */
	function elapsedUtcDays(from, to) {
		return (to.getTime() - from.getTime()) / MS_PER_DAY$1;
	}
	function dateDiffInDays$1(last, cur) {
		const utc1 = Date.UTC(last.getUTCFullYear(), last.getUTCMonth(), last.getUTCDate());
		const utc2 = Date.UTC(cur.getUTCFullYear(), cur.getUTCMonth(), cur.getUTCDate());
		return Math.floor((utc2 - utc1) / MS_PER_DAY$1);
	}

// ../srs-kit/dist/esm/chrono/numeric/index.js
	init_define_chrono_C3QDeBIF();
	init_schema_DqIdTp8W();
	const numericTimeNormalizer = defineChronoTimeNormalizer((value) => {
		const time = numberSchema["~standard"].validate(value.time);
		if (time.issues) return time;
		return { value: {
			previous: 0,
			current: time.value
		} };
	});
	const numericChrono = defineChrono({
		schema: { time: numberSchema },
		normalize: numericTimeNormalizer,
		create() {
			return {
				now: now$1,
				difference,
				add
			};
		}
	});
	const now$1 = () => 0;
	const difference = (from, to) => to - from;
	const add = (from, days) => from + days;

// ../srs-kit/dist/esm/chrono/temporal-instant/index.js
	init_define_chrono_C3QDeBIF();
	init_schema_DqIdTp8W();
	function getTemporalInstantConstructor() {
		const temporal = globalThis.Temporal;
		if ((temporal === null || temporal === void 0 ? void 0 : temporal.Instant) === void 0) throw new ReferenceError("Temporal.Instant is not available in this runtime. Install a Temporal polyfill or upgrade to Node.js 26+ for native Temporal support. See https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Temporal#browser_compatibility");
		return temporal.Instant;
	}
	const UTC_OFFSET_RE = /^[+-](?:[01]\d|2[0-3]):[0-5]\d$/;
	function parseTimeZoneId(timezone) {
		if (timezone === "UTC" || UTC_OFFSET_RE.test(timezone)) return timezone;
		try {
			return getTemporalInstantConstructor().fromEpochNanoseconds(0n).toZonedDateTimeISO(timezone).timeZoneId;
		} catch (_unused) {
			return;
		}
	}
	const temporalInstantConfigSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected temporal instant config" }] };
		const timezone = value.timezone === void 0 ? "UTC" : value.timezone;
		if (typeof timezone !== "string") return { issues: [{ message: "Expected timezone to be a string" }] };
		const timezoneId = parseTimeZoneId(timezone);
		if (timezoneId === void 0) return { issues: [{ message: "Expected valid timezone" }] };
		const fractional = fractionalDaysConfigSchema["~standard"].validate(value);
		if (fractional.issues) return fractional;
		return { value: {
			timezone: timezoneId,
			fractionalDays: fractional.value.fractionalDays
		} };
	});
	const temporalInstantSchema = defineSchema((value) => {
		return value instanceof getTemporalInstantConstructor() ? { value } : { issues: [{ message: "Expected Temporal.Instant" }] };
	});
	function invalidInstantFields() {
		return { issues: [{ message: "Expected Temporal.Instant fields" }] };
	}
	const temporalInstantCardFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value) || !("dueAt" in value)) return invalidInstantFields();
		const dueAt = temporalInstantSchema.safeParse(value.dueAt);
		if (!dueAt.success) return invalidInstantFields();
		if (value.lastReviewAt === void 0 || value.lastReviewAt === null) return { value: {
			dueAt: dueAt.data,
			lastReviewAt: null
		} };
		const lastReviewAt = temporalInstantSchema.safeParse(value.lastReviewAt);
		if (!lastReviewAt.success) return invalidInstantFields();
		return { value: {
			dueAt: dueAt.data,
			lastReviewAt: lastReviewAt.data
		} };
	});
	const temporalInstantRevlogFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value) || !("reviewTime" in value)) return invalidInstantFields();
		const card = temporalInstantCardFieldsSchema["~standard"].validate(value);
		if (card.issues) return card;
		const reviewTime = temporalInstantSchema.safeParse(value.reviewTime);
		if (!reviewTime.success) return invalidInstantFields();
		const revlog = card.value;
		revlog.reviewTime = reviewTime.data;
		return { value: revlog };
	});
	const MS_PER_DAY = 864e5;
	function utcDateDifferenceInDays(from, to) {
		const fromDate = from.toZonedDateTimeISO("UTC").toPlainDate();
		const toDate = to.toZonedDateTimeISO("UTC").toPlainDate();
		return fromDate.until(toDate, { largestUnit: "day" }).days;
	}
	function addFixedUtcDays(from, days) {
		return from.add({ milliseconds: Math.round(days * MS_PER_DAY) });
	}
	const NS_PER_MS = 1000000n;
	const differenceByMode = {
		fractional: fractionalZonedDifferenceInDays,
		utc: utcDateDifferenceInDays,
		zoned: zonedDateDifferenceInDays
	};
	const addByMode = {
		utc: addFixedUtcDays,
		zoned: addZonedCalendarDays
	};
	const temporalInstantChrono = defineChrono({
		schema: {
			config: temporalInstantConfigSchema,
			card: temporalInstantCardFieldsSchema,
			revlog: temporalInstantRevlogFieldsSchema,
			time: temporalInstantSchema
		},
		normalize(value) {
			if (!isObject$1(value)) return { issues: [{ message: "Expected Temporal.Instant fields" }] };
			if ("card" in value) {
				const card = temporalInstantCardFieldsSchema["~standard"].validate(value.card);
				if (card.issues) return card;
				const time = temporalInstantSchema["~standard"].validate(value.time);
				if (time.issues) return time;
				return { value: {
					previous: card.value.lastReviewAt,
					current: card.value.dueAt
				} };
			}
			const revlog = temporalInstantRevlogFieldsSchema["~standard"].validate(value.revlog);
			if (revlog.issues) return revlog;
			return { value: {
				previous: revlog.value.lastReviewAt,
				current: revlog.value.dueAt
			} };
		},
		defaultValue: {
			card({ previous, time }) {
				return {
					dueAt: time,
					lastReviewAt: previous !== null && previous !== void 0 ? previous : null
				};
			},
			revlog({ time, previous }) {
				var _previous$previous, _previous$current;
				return {
					dueAt: time,
					lastReviewAt: (_previous$previous = previous === null || previous === void 0 ? void 0 : previous.previous) !== null && _previous$previous !== void 0 ? _previous$previous : null,
					reviewTime: (_previous$current = previous === null || previous === void 0 ? void 0 : previous.current) !== null && _previous$current !== void 0 ? _previous$current : time
				};
			}
		},
		create({ config }) {
			getTemporalInstantConstructor();
			const { fractionalDays, timezone } = config;
			const addMode = timezone === "UTC" ? "utc" : "zoned";
			const differenceMode = fractionalDays ? "fractional" : addMode;
			return {
				now,
				compare,
				difference: (from, to) => differenceByMode[differenceMode](from, to, timezone),
				add: (from, days) => addByMode[addMode](from, days, timezone)
			};
		}
	});
	const now = () => Temporal.Now.instant();
	function compare(left, right) {
		if (left.epochNanoseconds < right.epochNanoseconds) return -1;
		if (left.epochNanoseconds > right.epochNanoseconds) return 1;
		return 0;
	}
	function zonedDateDifferenceInDays(from, to, timezone) {
		const fromDate = from.toZonedDateTimeISO(timezone).toPlainDate();
		const toDate = to.toZonedDateTimeISO(timezone).toPlainDate();
		return fromDate.until(toDate, { largestUnit: "day" }).days;
	}
	function fractionalZonedDifferenceInDays(from, to, timezone) {
		const fromZoned = from.toZonedDateTimeISO(timezone);
		const toZoned = to.toZonedDateTimeISO(timezone);
		return fromZoned.until(toZoned, {
			largestUnit: "day",
			smallestUnit: "nanosecond"
		}).total({
			unit: "day",
			relativeTo: fromZoned
		});
	}
	function addZonedCalendarDays(from, days, timezone) {
		const whole = Math.trunc(days);
		const fraction = days - whole;
		const shifted = from.toZonedDateTimeISO(timezone).add({ days: whole });
		if (fraction === 0) return shifted.toInstant();
		const neighbor = shifted.add({ days: fraction > 0 ? 1 : -1 });
		const dayLengthMs = Math.abs(Number((neighbor.epochNanoseconds - shifted.epochNanoseconds) / NS_PER_MS));
		const milliseconds = Math.round(Math.abs(fraction) * dayLengthMs) * Math.sign(fraction);
		return shifted.add({ milliseconds }).toInstant();
	}

// src/help.ts
	function clamp(value, min, max) {
		return Math.min(Math.max(value, min), max);
	}
	function roundTo(num, decimals) {
		const factor = 10 ** decimals;
		return Math.round(num * factor) / factor;
	}
	var init_help = __esmMin((() => {}));

// src/kit/schema-utils.ts
	function isObject(value) {
		return typeof value === "object" && value !== null;
	}
	function isNumberArray(value) {
		if (!Array.isArray(value)) return false;
		for (const item of value) if (typeof item !== "number" || !Number.isFinite(item)) return false;
		return true;
	}
	var init_schema_utils = __esmMin((() => {}));

// src/kit/schema.ts
	var FSRSMemoryStateSchema;
	var init_schema$1 = __esmMin((() => {
		init_schema_utils();
		FSRSMemoryStateSchema = defineSchema((value) => {
			if (isObject(value) && isFiniteNumber(value.stability) && isFiniteNumber(value.difficulty)) return { value: {
				stability: value.stability,
				difficulty: value.difficulty
			} };
			return { issues: [{ message: "Expected FSRS memory state" }] };
		});
	}));

// src/error.ts
	var FSRSError, FSRSValidationError;
	var init_error = __esmMin((() => {
		FSRSError = class FSRSError extends Error {
			constructor(message = "FSRS Error") {
				var _Error$captureStackTr, _Error;
				super(message);
				this.name = "FSRSError";
				(_Error$captureStackTr = (_Error = Error).captureStackTrace) === null || _Error$captureStackTr === void 0 || _Error$captureStackTr.call(_Error, this, FSRSError);
			}
		};
		FSRSValidationError = class FSRSValidationError extends FSRSError {
			constructor(message) {
				var _Error$captureStackTr2, _Error2;
				super(message);
				this.name = "FSRSValidationError";
				(_Error$captureStackTr2 = (_Error2 = Error).captureStackTrace) === null || _Error$captureStackTr2 === void 0 || _Error$captureStackTr2.call(_Error2, this, FSRSValidationError);
			}
		};
	}));

// src/legacy/convert.ts
	init_error();
	init_state_NPwq38gs();
	init_objectSpread2();
	/** @deprecated Use the selected scheduler/model schemas and explicit input conversion at application boundaries. */
	var TypeConvert = class TypeConvert {
		/** @deprecated Map legacy card fields to the selected scheduler's card input and deserialize dates explicitly. */
		static card(card) {
			return _objectSpread2(_objectSpread2({}, card), {}, {
				state: TypeConvert.state(card.state),
				due: TypeConvert.time(card.due),
				last_review: card.last_review ? TypeConvert.time(card.last_review) : void 0
			});
		}
		/** @deprecated Use ratingSchema for numeric values; map string labels explicitly before validation. */
		static rating(value) {
			if (typeof value === "string") {
				const firstLetter = value.charAt(0).toUpperCase();
				const restOfString = value.slice(1).toLowerCase();
				const ret = Rating[`${firstLetter}${restOfString}`];
				if (ret === void 0) throw new FSRSValidationError(`Invalid rating:[${value}]`);
				return ret;
			} else if (typeof value === "number") return value;
			throw new FSRSValidationError(`Invalid rating:[${value}]`);
		}
		/** @deprecated Use stateSchema for numeric values; map string labels explicitly before validation. */
		static state(value) {
			if (typeof value === "string") {
				const firstLetter = value.charAt(0).toUpperCase();
				const restOfString = value.slice(1).toLowerCase();
				const ret = State[`${firstLetter}${restOfString}`];
				if (ret === void 0) throw new FSRSValidationError(`Invalid state:[${value}]`);
				return ret;
			} else if (typeof value === "number") return value;
			throw new FSRSValidationError(`Invalid state:[${value}]`);
		}
		/** @deprecated Use new Date(value) for supported serialized inputs and reject invalid dates before passing them to dateChrono. */
		static time(value) {
			if (value instanceof Date) return value;
			const date = new Date(value);
			if (typeof value === "object" && value !== null && !Number.isNaN(Date.parse(value) || +date)) return date;
			else if (typeof value === "string") {
				const timestamp = Date.parse(value);
				if (!Number.isNaN(timestamp)) return new Date(timestamp);
				else throw new FSRSValidationError(`Invalid date:[${value}]`);
			} else if (typeof value === "number") return new Date(value);
			throw new FSRSValidationError(`Invalid date:[${value}]`);
		}
		/** @deprecated Map review logs to the selected scheduler's revlog input; preserve pre-review timestamps for rollback. */
		static review_log(log) {
			return _objectSpread2(_objectSpread2({}, log), {}, {
				due: TypeConvert.time(log.due),
				rating: TypeConvert.rating(log.rating),
				state: TypeConvert.state(log.state),
				review: TypeConvert.time(log.review)
			});
		}
	};

// src/middlewares/fuzzing/core.ts
	const FUZZ_RANGES = Object.freeze([
		{
			start: 2.5,
			end: 7,
			factor: .15
		},
		{
			start: 7,
			end: 20,
			factor: .1
		},
		{
			start: 20,
			end: Number.POSITIVE_INFINITY,
			factor: .05
		}
	]);
	function getFuzzRange(interval, elapsedDays, maximumInterval, fuzzRanges = FUZZ_RANGES) {
		let delta = 1;
		for (const range of fuzzRanges) delta += range.factor * Math.max(Math.min(interval, range.end) - range.start, 0);
		const cappedInterval = Math.min(interval, maximumInterval);
		let minInterval = Math.max(2, Math.round(cappedInterval - delta));
		const maxInterval = Math.min(Math.round(cappedInterval + delta), maximumInterval);
		if (cappedInterval > elapsedDays) minInterval = Math.max(minInterval, elapsedDays + 1);
		minInterval = Math.min(minInterval, maxInterval);
		return {
			minInterval,
			maxInterval
		};
	}
	function fnv1a32(str) {
		let hash = 2166136261;
		for (let index = 0; index < str.length; index += 1) {
			hash ^= str.charCodeAt(index);
			hash = Math.imul(hash, 16777619);
		}
		return hash >>> 0;
	}
	function mulberry32(seed) {
		let a = seed >>> 0;
		return () => {
			let t = a += 1831565813;
			t = Math.imul(t ^ t >>> 15, t | 1);
			t ^= t + Math.imul(t ^ t >>> 7, t | 61);
			return ((t ^ t >>> 14) >>> 0) / 4294967296;
		};
	}
	const fnv1aMulberry32Rng = (seed) => mulberry32(fnv1a32(seed));
	/**
	* Applies deterministic fuzzing, preserving unfuzzed fractional intervals when configured.
	*/
	function withFuzzing(interval, elapsedDays, config, seed) {
		if (!config.enableFuzz || interval < 2.5) return config.fractionalDays ? interval : Math.round(interval);
		const { minInterval, maxInterval } = getFuzzRange(interval, elapsedDays, config.maximumInterval);
		const fuzzFactor = fnv1aMulberry32Rng(seed !== null && seed !== void 0 ? seed : String(Date.now()))();
		return Math.floor(fuzzFactor * (maxInterval - minInterval + 1) + minInterval);
	}

// src/legacy/help.ts
	init_error();
	init_state_NPwq38gs();
	/**
	* 计算日期和时间的偏移，并返回一个新的日期对象。
	* @param now 当前日期和时间
	* @param t 时间偏移量，当 isDay 为 true 时表示天数，为 false 时表示分钟
	* @param isDay （可选）是否按天数单位进行偏移，默认为 false，表示按分钟单位计算偏移
	* @returns 偏移后的日期和时间对象
	* @deprecated Use scheduler.chrono.add(date, days); convert minute offsets to days.
	*/
	function date_scheduler(now, t, isDay) {
		return new Date(isDay ? TypeConvert.time(now).getTime() + t * 24 * 60 * 60 * 1e3 : TypeConvert.time(now).getTime() + t * 60 * 1e3);
	}
	/** @deprecated Use scheduler.chrono.difference(from, to) in days; choose fractional-day and rounding behavior explicitly. */
	function date_diff(now, pre, unit) {
		if (!now || !pre) throw new FSRSValidationError("Invalid date");
		const diff = TypeConvert.time(now).getTime() - TypeConvert.time(pre).getTime();
		let r = 0;
		switch (unit) {
			case "days":
				r = Math.floor(diff / 864e5);
				break;
			case "minutes": r = Math.floor(diff / 6e4);
		}
		return r;
	}
	/** @deprecated Format dates in the application with Intl.DateTimeFormat or an explicit formatter if the legacy output format is required. */
	function formatDate(dateInput) {
		const date = TypeConvert.time(dateInput);
		const year = date.getFullYear();
		const month = date.getMonth() + 1;
		const day = date.getDate();
		const hours = date.getHours();
		const minutes = date.getMinutes();
		const seconds = date.getSeconds();
		return `${year}-${padZero(month)}-${padZero(day)} ${padZero(hours)}:${padZero(minutes)}:${padZero(seconds)}`;
	}
	function padZero(num) {
		return num < 10 ? `0${num}` : `${num}`;
	}
	const TIMEUNIT = [
		60,
		60,
		24,
		31,
		12
	];
	const TIMEUNITFORMAT = [
		"second",
		"min",
		"hour",
		"day",
		"month",
		"year"
	];
	/** @deprecated Format relative times in the application with Intl.RelativeTimeFormat; select units and rounding explicitly. */
	function show_diff_message(due, last_review, unit, timeUnit = TIMEUNITFORMAT) {
		due = TypeConvert.time(due);
		last_review = TypeConvert.time(last_review);
		if (timeUnit.length !== TIMEUNITFORMAT.length) timeUnit = TIMEUNITFORMAT;
		let diff = due.getTime() - last_review.getTime();
		let i = 0;
		diff /= 1e3;
		for (i = 0; i < TIMEUNIT.length; i++) {
			if (diff < TIMEUNIT[i]) break;
			diff /= TIMEUNIT[i];
		}
		return `${Math.floor(diff)}${unit ? timeUnit[i] : ""}`;
	}
	/** @deprecated Use grades from @open-spaced-repetition/srs-kit/primitives. */
	const Grades = Object.freeze([
		Rating.Again,
		Rating.Hard,
		Rating.Good,
		Rating.Easy
	]);
	/** @deprecated Use getFuzzRange from the fuzzing core. */
	function get_fuzz_range(interval, elapsed_days, maximum_interval) {
		const { minInterval, maxInterval } = getFuzzRange(interval, elapsed_days, maximum_interval);
		return {
			min_ivl: minInterval,
			max_ivl: maxInterval
		};
	}
	/** @deprecated Use the configured scheduler.chrono.difference(from, to); preserve UTC calendar-day semantics explicitly if needed. */
	function dateDiffInDays(last, cur) {
		const utc1 = Date.UTC(last.getUTCFullYear(), last.getUTCMonth(), last.getUTCDate());
		const utc2 = Date.UTC(cur.getUTCFullYear(), cur.getUTCMonth(), cur.getUTCDate());
		return Math.floor((utc2 - utc1) / 864e5);
	}

// src/legacy/abstract_scheduler.ts
	init_error();
	init_state_NPwq38gs();
	init_defineProperty();
	/** @deprecated Use defineScheduler with an explicit model, chrono, and middleware. */
	var AbstractScheduler = class {
		/** @deprecated Use defineScheduler(...).create({ config }). */
		constructor(card, now, model, parameters, strategies) {
			_defineProperty(this, "last", void 0);
			_defineProperty(this, "current", void 0);
			_defineProperty(this, "review_time", void 0);
			_defineProperty(this, "next", /* @__PURE__ */ new Map());
			_defineProperty(this, "model", void 0);
			_defineProperty(this, "parameters", void 0);
			_defineProperty(this, "strategies", void 0);
			_defineProperty(this, "elapsed_days", 0);
			_defineProperty(this, "_seed", void 0);
			this.model = model;
			this.parameters = parameters;
			this.last = TypeConvert.card(card);
			this.current = TypeConvert.card(card);
			this.review_time = TypeConvert.time(now);
			this.strategies = strategies;
			this.init();
		}
		checkGrade(grade) {
			if (!Number.isFinite(grade) || grade < 1 || grade > 4) throw new FSRSValidationError(`Invalid grade "${grade}",expected 1-4`);
		}
		init() {
			const { state, last_review } = this.current;
			let interval = 0;
			if (state !== State.New && last_review) interval = dateDiffInDays(last_review, this.review_time);
			this.current.last_review = this.review_time;
			this.elapsed_days = interval;
			this.current.reps += 1;
			this._seed = `${this.review_time.getTime()}_${this.current.reps}_${this.current.difficulty * this.current.stability}`;
		}
		/** @deprecated Use scheduler.preview({ card, now }) from the new scheduler API. */
		preview() {
			return {
				[Rating.Again]: this.review(Rating.Again),
				[Rating.Hard]: this.review(Rating.Hard),
				[Rating.Good]: this.review(Rating.Good),
				[Rating.Easy]: this.review(Rating.Easy),
				[Symbol.iterator]: this.previewIterator.bind(this)
			};
		}
		*previewIterator() {
			for (const grade of Grades) yield this.review(grade);
		}
		/** @deprecated Use scheduler.review({ card, now, grade }) from the new scheduler API. */
		review(grade) {
			const { state } = this.last;
			let item;
			this.checkGrade(grade);
			switch (state) {
				case State.New:
					item = this.newState(grade);
					break;
				case State.Learning:
				case State.Relearning:
					item = this.learningState(grade);
					break;
				case State.Review: item = this.reviewState(grade);
			}
			return item;
		}
		buildLog(rating) {
			const { last_review, due } = this.last;
			return {
				rating,
				state: this.current.state,
				due: last_review || due,
				stability: this.current.stability,
				difficulty: this.current.difficulty,
				scheduled_days: this.current.scheduled_days,
				learning_steps: this.current.learning_steps,
				review: this.review_time
			};
		}
	};

// package.json
	var version = "6.0.1";

// src/models/fsrs-5/constants.ts
	var FSRS5_DECAY, FSRS5_FACTOR, FSRS5_W17_W18_CEILING, INIT_S_MAX$4, FSRS5_MODEL_BOUNDS, FSRS5_DEFAULT_WEIGHTS, FSRS5ParameterBounds;
	var init_constants$5 = __esmMin((() => {
		FSRS5_DECAY = .5;
		FSRS5_FACTOR = 19 / 81;
		FSRS5_W17_W18_CEILING = 2;
		INIT_S_MAX$4 = 100;
		FSRS5_MODEL_BOUNDS = Object.freeze({
			sMin: .01,
			sMax: 36500,
			dMin: 1,
			dMax: 10
		});
		FSRS5_DEFAULT_WEIGHTS = Object.freeze([
			.40255,
			1.18385,
			3.173,
			15.69105,
			7.1949,
			.5345,
			1.4604,
			.0046,
			1.54575,
			.1192,
			1.01925,
			1.9395,
			.11,
			.29605,
			2.2698,
			.2315,
			2.9898,
			.51655,
			.6621
		]);
		FSRS5ParameterBounds = () => [
			[FSRS5_MODEL_BOUNDS.sMin, 100],
			[FSRS5_MODEL_BOUNDS.sMin, 100],
			[FSRS5_MODEL_BOUNDS.sMin, 100],
			[FSRS5_MODEL_BOUNDS.sMin, 100],
			[FSRS5_MODEL_BOUNDS.dMin, FSRS5_MODEL_BOUNDS.dMax],
			[.001, 4],
			[.001, 4],
			[.001, .75],
			[0, 4.5],
			[0, .8],
			[.001, 3.5],
			[.001, 5],
			[.001, .25],
			[.001, .9],
			[0, 4],
			[0, 1],
			[1, 6],
			[0, 2],
			[0, 2]
		];
	}));

// src/models/fsrs-6/constants.ts
	var FSRS6_DECAY, INIT_S_MAX$3, FSRS6_MODEL_BOUNDS, FSRS6_DEFAULT_WEIGHTS, FSRS6ParameterBounds;
	var init_constants$4 = __esmMin((() => {
		FSRS6_DECAY = .1542;
		INIT_S_MAX$3 = 100;
		FSRS6_MODEL_BOUNDS = Object.freeze({
			sMin: .001,
			sMax: 36500,
			dMin: 1,
			dMax: 10
		});
		FSRS6_DEFAULT_WEIGHTS = Object.freeze([
			.212,
			1.2931,
			2.3065,
			8.2956,
			6.4133,
			.8334,
			3.0194,
			.001,
			1.8722,
			.1666,
			.796,
			1.4835,
			.0614,
			.2629,
			1.6483,
			.6014,
			1.8729,
			.5425,
			.0912,
			.0658,
			FSRS6_DECAY
		]);
		FSRS6ParameterBounds = (w17W18Ceiling, enableShortTerm = true) => [
			[FSRS6_MODEL_BOUNDS.sMin, 100],
			[FSRS6_MODEL_BOUNDS.sMin, 100],
			[FSRS6_MODEL_BOUNDS.sMin, 100],
			[FSRS6_MODEL_BOUNDS.sMin, 100],
			[FSRS6_MODEL_BOUNDS.dMin, FSRS6_MODEL_BOUNDS.dMax],
			[.001, 4],
			[.001, 4],
			[.001, .75],
			[0, 4.5],
			[0, .8],
			[.001, 3.5],
			[.001, 5],
			[.001, .25],
			[.001, .9],
			[0, 4],
			[0, 1],
			[1, 6],
			[0, w17W18Ceiling],
			[0, w17W18Ceiling],
			[enableShortTerm ? .01 : 0, .8],
			[.1, .8]
		];
	}));

// src/legacy/constant.ts
	init_constants$5();
	init_constants$4();
	const default_request_retention = .9;
	const default_maximum_interval = 36500;
	const default_enable_fuzz = false;
	const default_enable_short_term = true;
	/** Package version only; read the selected model name from scheduler.definition.model.name. */
	const FSRSVersion = `v${version}`;
	const S_MIN = FSRS6_MODEL_BOUNDS.sMin;
	const S_MAX = FSRS6_MODEL_BOUNDS.sMax;
	const INIT_S_MAX = 100;
	const default_w = FSRS6_DEFAULT_WEIGHTS;
	const W17_W18_Ceiling = 2;
	/** @deprecated Use clipFSRS6Parameters from ts-fsrs/models/fsrs-6 to clip weights; it returns weights, not a bounds array. */
	const CLAMP_PARAMETERS = FSRS6ParameterBounds;

// src/middlewares/learning-steps/core.ts
	init_esm();
	init_error();
	const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
	const ConvertStepUnitToMinutes = (step) => {
		if (typeof step !== "string" || step.length < 2) throw new FSRSValidationError(`Invalid step value: ${step}`);
		const unit = step.slice(-1);
		const numericPart = step.slice(0, -1);
		if (!DECIMAL_PATTERN.test(numericPart)) throw new FSRSValidationError(`Invalid step value: ${step}`);
		const value = Number(numericPart);
		if (!Number.isFinite(value)) throw new FSRSValidationError(`Invalid step value: ${step}`);
		let minutes;
		switch (unit) {
			case "m":
				minutes = value;
				break;
			case "h":
				minutes = value * 60;
				break;
			case "d":
				minutes = value * 1440;
				break;
			default: throw new FSRSValidationError(`Invalid step unit: ${step}, expected m/h/d`);
		}
		if (!Number.isFinite(minutes) || !Number.isFinite(minutes * 60)) throw new FSRSValidationError(`Invalid step value: ${step}`);
		return minutes;
	};
	/**
	* Calculates the grade-specific schedule for the current learning step.
	*
	* The focused config keeps this core independent from the legacy
	* `FSRSParameters` shape so it can also drive the scheduler middleware.
	*/
	const calculateLearningSteps = (config, state, learningStep) => {
		const steps = state === State.Relearning || state === State.Review ? config.relearningSteps : config.learningSteps;
		const stepsLength = steps.length;
		if (stepsLength === 0 || learningStep >= stepsLength) return {};
		const learningStepUnit = steps[Math.max(0, learningStep)];
		if (state === State.Review) return { [Rating.Again]: {
			scheduledMinutes: ConvertStepUnitToMinutes(learningStepUnit),
			nextStep: 0
		} };
		const firstMinutes = ConvertStepUnitToMinutes(steps[0]);
		const secondMinutes = stepsLength > 1 ? ConvertStepUnitToMinutes(steps[1]) : void 0;
		const hardMinutes = secondMinutes === void 0 ? firstMinutes * 1.5 : (firstMinutes + secondMinutes) / 2;
		const result = {
			[Rating.Again]: {
				scheduledMinutes: firstMinutes,
				nextStep: 0
			},
			[Rating.Hard]: {
				scheduledMinutes: hardMinutes,
				nextStep: learningStep
			}
		};
		const nextStepUnit = steps[learningStep + 1];
		if (nextStepUnit) {
			const nextMinutes = learningStep === 0 && secondMinutes !== void 0 ? secondMinutes : ConvertStepUnitToMinutes(nextStepUnit);
			if (nextMinutes > 0) result[Rating.Good] = {
				scheduledMinutes: nextMinutes,
				nextStep: learningStep + 1
			};
		}
		return result;
	};

// src/middlewares/learning-steps/schema.ts
	init_esm();
	const defaultLearningSteps = Object.freeze(["1m", "10m"]);
	const defaultRelearningSteps = Object.freeze(["10m"]);
	const defaultGraduatingInterval = 1;
	function isStepUnit(value) {
		if (typeof value !== "string") return false;
		try {
			const minutes = ConvertStepUnitToMinutes(value);
			return Number.isFinite(minutes * 9e4);
		} catch (_unused) {
			return false;
		}
	}
	function isStepList(value) {
		if (!Array.isArray(value) || Object.getOwnPropertyNames(value).length - 1 < value.length) return false;
		for (let index = 0; index < value.length; index++) if (!Object.hasOwn(value, index) || !isStepUnit(value[index])) return false;
		return true;
	}
	const learningStepsConfigSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected learning steps config object" }] };
		const { enableShortTerm, learningSteps, relearningSteps } = value;
		if (typeof enableShortTerm !== "boolean") return { issues: [{ message: "Expected enableShortTerm boolean" }] };
		if (!isStepList(learningSteps)) return { issues: [{ message: "Expected valid learningSteps array" }] };
		if (!isStepList(relearningSteps)) return { issues: [{ message: "Expected valid relearningSteps array" }] };
		const { graduatingInterval = 1, allowModelOverride = false } = value;
		if (!isFiniteNumber(graduatingInterval) || graduatingInterval <= 0) return { issues: [{ message: "Expected positive graduatingInterval days" }] };
		if (typeof allowModelOverride !== "boolean") return { issues: [{ message: "Expected allowModelOverride boolean" }] };
		return { value: {
			enableShortTerm,
			learningSteps,
			relearningSteps,
			graduatingInterval,
			allowModelOverride
		} };
	});
	const learningStepFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected learning step fields object" }] };
		const { learningStep } = value;
		if (learningStep === void 0) return { value: { learningStep: 0 } };
		if (typeof learningStep !== "number" || !Number.isSafeInteger(learningStep) || learningStep < 0) return { issues: [{ message: "Expected non-negative integer learningStep" }] };
		return { value: { learningStep } };
	});

// src/models/fsrs-6/parameters.ts
	var decaySchema$1, clipFSRS6Parameters, checkFSRS6Parameters, migrateFSRS6Parameters, fsrs6ConfigSchema;
	var init_parameters$5 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_schema_utils();
		init_constants$5();
		init_constants$4();
		decaySchema$1 = defineSchema((value) => typeof value === "number" && value >= .1 && value <= .8 ? { value } : { issues: [{ message: "Expected decay between 0.1 and 0.8" }] });
		clipFSRS6Parameters = (parameters, numRelearningSteps = 0, enableShortTerm = true) => {
			const clip = FSRS6ParameterBounds(2, enableShortTerm).slice(0, parameters.length);
			if (Math.max(0, numRelearningSteps) > 1 && parameters.length >= 19) {
				const w11 = clamp(parameters[11] || 0, clip[11][0], clip[11][1]);
				const w13 = clamp(parameters[13] || 0, clip[13][0], clip[13][1]);
				const w14 = clamp(parameters[14] || 0, clip[14][0], clip[14][1]);
				const value = -(Math.log(w11) + Math.log(Math.pow(2, w13) - 1) + w14 * .3) / numRelearningSteps;
				const w17W18Ceiling = clamp(roundTo(Math.sqrt(Math.max(value, 0)), 8), .01, 2);
				clip[17] = [clip[17][0], w17W18Ceiling];
				clip[18] = [clip[18][0], w17W18Ceiling];
			}
			return clip.map(([min, max], index) => clamp(parameters[index] || 0, min, max));
		};
		checkFSRS6Parameters = (parameters, numRelearningSteps = 0, enableShortTerm = true) => {
			const clipped = clipFSRS6Parameters(Array.from(parameters), numRelearningSteps, enableShortTerm);
			if (!(parameters.length === FSRS6_DEFAULT_WEIGHTS.length && clipped.every((value, index) => value === parameters[index]))) throw new FSRSValidationError("Expected FSRS6 weights within model bounds.");
			return parameters;
		};
		migrateFSRS6Parameters = (parameters) => {
			if (!Array.isArray(parameters) || parameters.length === 0) return [...FSRS6_DEFAULT_WEIGHTS];
			switch (parameters.length) {
				case 21: return Array.from(parameters);
				case 19: return Array.from(parameters).concat([0, FSRS5_DECAY]);
				case 17: {
					const weights = Array.from(parameters);
					weights[4] = +(weights[5] * 2 + weights[4]).toFixed(8);
					weights[5] = +(Math.log(weights[5] * 3 + 1) / 3).toFixed(8);
					weights[6] = +(weights[6] + .5).toFixed(8);
					return weights.concat([
						0,
						0,
						0,
						FSRS5_DECAY
					]);
				}
				default: throw new FSRSValidationError(`Invalid parameters length "${parameters.length}", expected 17, 19 or 21.`);
			}
		};
		fsrs6ConfigSchema = defineSchema((value) => {
			if (isObject$1(value) && isNumberArray(value.weights) && typeof value.enableShortTerm === "boolean" && typeof value.numRelearningSteps === "number" && Number.isSafeInteger(value.numRelearningSteps) && value.numRelearningSteps >= 0) return { value: {
				weights: value.weights,
				enableShortTerm: value.enableShortTerm,
				numRelearningSteps: value.numRelearningSteps
			} };
			return { issues: [{ message: "Expected FSRS6 config" }] };
		});
	}));

// src/legacy/default.ts
	init_error();
	init_parameters$5();
	init_state_NPwq38gs();
	/**
	* @returns The input if the parameters are valid, throws if they are invalid
	* @example
	* try {
	*   generatorParameters({
	*     w: checkParameters([0.40255])
	*   });
	* } catch (e: any) {
	*   alert(e);
	* }
	* @deprecated Use the selected model's parameter helpers, such as migrateFSRS6Parameters and checkFSRS6Parameters from ts-fsrs/models/fsrs-6.
	*/
	const checkParameters = (parameters) => {
		if (parameters.find((param) => !Number.isFinite(param)) !== void 0) throw new FSRSValidationError(`Non-finite or NaN value in parameters ${parameters}`);
		else if (![
			17,
			19,
			21
		].includes(parameters.length)) throw new FSRSValidationError(`Invalid parameter length: ${parameters.length}. Must be 17, 19 or 21 for FSRSv4, 5 and 6 respectively.`);
		return parameters;
	};
	/** @deprecated Use DefaultScheduler(options) or defineScheduler(...).create({ config }). */
	const generatorParameters = (props) => {
		var _props$enable_short_t, _props$enable_fuzz;
		const learning_steps = Array.isArray(props === null || props === void 0 ? void 0 : props.learning_steps) ? props.learning_steps : defaultLearningSteps;
		const relearning_steps = Array.isArray(props === null || props === void 0 ? void 0 : props.relearning_steps) ? props.relearning_steps : defaultRelearningSteps;
		const enable_short_term = (_props$enable_short_t = props === null || props === void 0 ? void 0 : props.enable_short_term) !== null && _props$enable_short_t !== void 0 ? _props$enable_short_t : true;
		const w = migrateFSRS6Parameters((props === null || props === void 0 ? void 0 : props.w) ? Array.from(props.w) : void 0);
		return {
			request_retention: (props === null || props === void 0 ? void 0 : props.request_retention) || .9,
			maximum_interval: (props === null || props === void 0 ? void 0 : props.maximum_interval) || 36500,
			w,
			enable_fuzz: (_props$enable_fuzz = props === null || props === void 0 ? void 0 : props.enable_fuzz) !== null && _props$enable_fuzz !== void 0 ? _props$enable_fuzz : false,
			enable_short_term,
			learning_steps,
			relearning_steps
		};
	};
	/**
	* Create an empty card
	* @param now Current time
	* @example
	* ```typescript
	* const card: Card = createEmptyCard(new Date());
	* ```
	* @deprecated Use scheduler.newCard({ now }) from DefaultScheduler or defineScheduler.
	*/
	function createEmptyCard(now) {
		return {
			due: now ? TypeConvert.time(now) : /* @__PURE__ */ new Date(),
			stability: 0,
			difficulty: 0,
			scheduled_days: 0,
			reps: 0,
			lapses: 0,
			learning_steps: 0,
			state: State.New,
			last_review: void 0
		};
	}

// src/models/fsrs-6/algorithm.ts
	function forgetting_curve$4(decayOrParams, elapsed_days, stability) {
		const { decay, factor } = computeDecayFactor(decayOrParams);
		return roundTo(Math.pow(1 + factor * elapsed_days / stability, decay), 8);
	}
	var computeDecayFactor, FSRS6Algorithm;
	var init_algorithm$5 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_defineProperty();
		computeDecayFactor = (decayOrParams) => {
			const decay = typeof decayOrParams === "number" ? -decayOrParams : -decayOrParams[20];
			const factor = Math.exp(Math.pow(decay, -1) * Math.log(.9)) - 1;
			return {
				decay,
				factor: roundTo(factor, 8)
			};
		};
		FSRS6Algorithm = class {
			constructor(weights, enableShortTerm, bounds) {
				this.weights = weights;
				this.enableShortTerm = enableShortTerm;
				this.bounds = bounds;
				_defineProperty(this, "decayWeight", NaN);
				_defineProperty(this, "decay", 0);
				_defineProperty(this, "factor", 0);
				_defineProperty(this, "forgetting_curve", void 0);
				if (!Array.isArray(weights) || weights.length !== 21) throw new FSRSValidationError(`FSRS6Algorithm requires exactly 21 weights, but received ${weights === null || weights === void 0 ? void 0 : weights.length}`);
				this.forgetting_curve = (elapsed_days, stability) => {
					const { decay, factor } = this.getDecayFactor();
					return roundTo(Math.pow(1 + factor * elapsed_days / stability, decay), 8);
				};
			}
			getDecayFactor() {
				const decayWeight = this.weights[20];
				if (decayWeight !== this.decayWeight) {
					const { decay, factor } = computeDecayFactor(decayWeight);
					this.decayWeight = decayWeight;
					this.decay = decay;
					this.factor = factor;
				}
				return {
					decay: this.decay,
					factor: this.factor
				};
			}
			init_stability(g) {
				return clamp(this.weights[g - 1], this.bounds.sMin, this.bounds.sMax);
			}
			init_difficulty(g) {
				const w = this.weights;
				const d = w[4] - Math.exp((g - 1) * w[5]) + 1;
				return roundTo(d, 8);
			}
			next_interval(s, desired_retention) {
				if (!Number.isFinite(desired_retention) || desired_retention <= 0 || desired_retention > 1) throw new FSRSValidationError("Desired retention rate should be in the range (0,1]");
				const { decay, factor } = this.getDecayFactor();
				return Math.max(Math.round(s / factor * (Math.pow(desired_retention, 1 / decay) - 1)), 1);
			}
			/**
			* @see https://github.com/open-spaced-repetition/fsrs4anki/issues/697
			*/
			linear_damping(delta_d, old_d) {
				return roundTo(delta_d * (10 - old_d) / 9, 8);
			}
			next_difficulty(d, g) {
				const delta_d = -this.weights[6] * (g - 3);
				const next_d = d + this.linear_damping(delta_d, d);
				return clamp(this.mean_reversion(this.init_difficulty(Rating.Easy), next_d), 1, 10);
			}
			mean_reversion(init, current) {
				const w = this.weights;
				return roundTo(w[7] * init + (1 - w[7]) * current, 8);
			}
			next_recall_stability(d, s, r, g) {
				const w = this.weights;
				const hard_penalty = Rating.Hard === g ? w[15] : 1;
				const easy_bound = Rating.Easy === g ? w[16] : 1;
				return roundTo(clamp(s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp((1 - r) * w[10]) - 1) * hard_penalty * easy_bound), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_forget_stability(d, s, r) {
				const w = this.weights;
				return roundTo(clamp(w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_short_term_stability(s, g) {
				const w = this.weights;
				const sinc = Math.pow(s, -w[19]) * Math.exp(w[17] * (g - 3 + w[18]));
				const maskedSinc = g >= Rating.Hard ? Math.max(sinc, 1) : sinc;
				return roundTo(clamp(s * maskedSinc, this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_state(memory_state, t, g, r) {
				const { difficulty: d, stability: s } = memory_state !== null && memory_state !== void 0 ? memory_state : {
					difficulty: 0,
					stability: 0
				};
				if (t < 0) throw new FSRSValidationError(`Invalid delta_t "${t}"`);
				if (g < 0 || g > 4) throw new FSRSValidationError(`Invalid grade "${g}"`);
				if (g === Rating.Manual) return {
					difficulty: d,
					stability: s
				};
				const grade = g;
				if (d === 0 && s === 0) return {
					difficulty: clamp(this.init_difficulty(grade), 1, 10),
					stability: this.init_stability(grade)
				};
				if (d < 1 || s < this.bounds.sMin) throw new FSRSValidationError(`Invalid memory state { difficulty: ${d}, stability: ${s} }`);
				const w = this.weights;
				r = typeof r === "number" ? r : this.forgetting_curve(t, s);
				let new_s;
				if (t === 0 && this.enableShortTerm) new_s = this.next_short_term_stability(s, grade);
				else if (g === 1) {
					const s_after_fail = this.next_forget_stability(d, s, r);
					let [w_17, w_18] = [0, 0];
					if (this.enableShortTerm) {
						w_17 = w[17];
						w_18 = w[18];
					}
					const next_s_min = s / Math.exp(w_17 * w_18);
					new_s = clamp(roundTo(next_s_min, 8), this.bounds.sMin, s_after_fail);
				} else new_s = this.next_recall_stability(d, s, r, grade);
				return {
					difficulty: this.next_difficulty(d, grade),
					stability: new_s
				};
			}
		};
	}));

// src/kit/index.ts
	var init_kit = __esmMin((() => {
		init_schema$1();
	}));

// src/models/fsrs-6/model.ts
	var createFSRS6Model, FSRS6Model;
	var init_model$5 = __esmMin((() => {
		init_esm();
		init_kit();
		init_algorithm$5();
		init_constants$4();
		init_parameters$5();
		createFSRS6Model = (config) => {
			const bounds = FSRS6_MODEL_BOUNDS;
			const algo = new FSRS6Algorithm(config.weights, config.enableShortTerm, FSRS6_MODEL_BOUNDS);
			const step = ({ memoryState, rating, elapsedDays, retrievability }) => {
				return algo.next_state(memoryState, elapsedDays, rating, retrievability);
			};
			const nextInterval = (memoryState, desiredRetention) => {
				return algo.next_interval(memoryState.stability, desiredRetention);
			};
			const forgettingCurve = (memoryState, elapsedDays) => {
				return algo.forgetting_curve(elapsedDays, memoryState.stability);
			};
			const forward = ({ history, initialState }) => {
				const states = [];
				let memoryState = initialState || null;
				for (const review of history) {
					memoryState = step({
						memoryState,
						rating: review.rating,
						elapsedDays: review.deltaT
					});
					states.push(memoryState);
				}
				return states;
			};
			return {
				config,
				bounds,
				algorithm: algo,
				step,
				nextInterval,
				forgettingCurve,
				forward
			};
		};
		FSRS6Model = defineModel({
			name: "fsrs-6",
			schema: {
				config: fsrs6ConfigSchema,
				memoryState: FSRSMemoryStateSchema
			},
			defaultValue: { memoryState() {
				return {
					stability: 0,
					difficulty: 0
				};
			} },
			create({ config, migrate = true, clip = true, check = true, bypass = false }) {
				if (bypass) return createFSRS6Model(config);
				let weights = migrate ? migrateFSRS6Parameters(config.weights) : config.weights;
				if (clip && Array.isArray(weights)) weights = clipFSRS6Parameters(weights, config.numRelearningSteps, config.enableShortTerm);
				if (check) checkFSRS6Parameters(weights, config.numRelearningSteps, config.enableShortTerm);
				const $config = fsrs6ConfigSchema.parse({
					weights,
					enableShortTerm: config.enableShortTerm,
					numRelearningSteps: config.numRelearningSteps
				});
				return createFSRS6Model(Object.freeze($config));
			}
		});
	}));

// src/models/fsrs-6/index.ts
	var fsrs_6_exports = /* @__PURE__ */ __exportAll({
		FSRS6Algorithm: () => FSRS6Algorithm,
		FSRS6Model: () => FSRS6Model,
		FSRS6_DECAY: () => FSRS6_DECAY,
		FSRS6_DEFAULT_WEIGHTS: () => FSRS6_DEFAULT_WEIGHTS,
		FSRS6_MODEL_BOUNDS: () => FSRS6_MODEL_BOUNDS,
		FSRS6_W17_W18_CEILING: () => 2,
		checkFSRS6Parameters: () => checkFSRS6Parameters,
		clipFSRS6Parameters: () => clipFSRS6Parameters,
		computeDecayFactor: () => computeDecayFactor,
		decaySchema: () => decaySchema$1,
		forgettingCurve: () => forgetting_curve$4,
		fsrs6ConfigSchema: () => fsrs6ConfigSchema,
		migrateFSRS6Parameters: () => migrateFSRS6Parameters
	});
	var init_fsrs_6 = __esmMin((() => {
		init_algorithm$5();
		init_constants$4();
		init_model$5();
		init_parameters$5();
	}));

// src/middlewares/monotonic-interval/core.ts
/**
	* Keeps rating intervals monotonic after rounding and fuzzing.
	*
	* The first interval is capped at the maximum. Zero-day intervals may remain
	* equal; after a positive result, each later interval is kept at least one day
	* after the previous result until the maximum is reached. The input tuple is
	* never mutated.
	*/
	function calculateScheduleDays(candidates, maximumInterval) {
		const first = Math.min(candidates[0], maximumInterval);
		if (candidates.length === 1) return [first];
		const second = Math.min(Math.max(candidates[1], first === 0 ? 0 : first + 1), maximumInterval);
		if (candidates.length === 2) return [first, second];
		const third = Math.min(Math.max(candidates[2], second === 0 ? 0 : second + 1), maximumInterval);
		if (candidates.length === 3) return [
			first,
			second,
			third
		];
		return [
			first,
			second,
			third,
			Math.min(Math.max(candidates[3], third === 0 ? 0 : third + 1), maximumInterval)
		];
	}
	const SECONDS_PER_DAY = 86400;
	const toSeconds = (days) => Math.round(days * SECONDS_PER_DAY);
	/**
	* Keeps the current rating interval after every lower rating.
	*
	* Once a day interval appears, later ratings advance by at least one day and
	* sub-day candidates are ignored. Otherwise sub-day intervals never decrease,
	* and a candidate that is not lower than the previous one advances by one
	* second when it would land on the same second as the previous result. Zero-day
	* intervals may remain equal.
	*/
	function calculateScheduleDay(candidates, maximumInterval) {
		var _scheduledDay;
		let scheduledDay;
		let subDay = candidates[0];
		for (let index = 0; index < candidates.length; index++) {
			const interval = candidates[index];
			if (interval >= 1) scheduledDay = Math.min(scheduledDay === void 0 ? interval : Math.max(interval, scheduledDay + 1), maximumInterval);
			else if (scheduledDay === void 0 && index > 0) {
				const raised = Math.max(interval, subDay);
				subDay = subDay > 0 && toSeconds(interval) >= toSeconds(candidates[index - 1]) && toSeconds(raised) === toSeconds(subDay) ? subDay + 1 / SECONDS_PER_DAY : raised;
			}
		}
		return (_scheduledDay = scheduledDay) !== null && _scheduledDay !== void 0 ? _scheduledDay : subDay;
	}

// src/legacy/strategies/types.ts
/** @deprecated Use defineScheduler and defineMiddleware to compose scheduling policies. */
	let StrategyMode = /* @__PURE__ */ function(StrategyMode) {
		StrategyMode["SCHEDULER"] = "Scheduler";
		StrategyMode["LEARNING_STEPS"] = "LearningSteps";
		return StrategyMode;
	}({});

// src/legacy/impl/basic_scheduler.ts
	init_state_NPwq38gs();
	init_defineProperty();
	const SECONDS_PER_MINUTE$1 = 60;
	var BasicScheduler = class extends AbstractScheduler {
		constructor(card, now, model, parameters, strategies) {
			super(card, now, model, parameters, strategies);
			_defineProperty(this, "learningSteps", void 0);
			_defineProperty(this, "learningStepsConfig", void 0);
			_defineProperty(this, "learningStepsResult", void 0);
			this.learningStepsConfig = {
				learningSteps: parameters.learning_steps,
				relearningSteps: parameters.relearning_steps
			};
			let learningSteps = calculateLearningSteps;
			if (this.strategies) {
				const customStrategy = this.strategies.get("LearningSteps");
				if (customStrategy) learningSteps = customStrategy;
			}
			this.learningSteps = learningSteps;
		}
		getLearningInfo(card, grade) {
			var _steps$grade$schedule, _steps$grade, _steps$grade$nextStep, _steps$grade2;
			card.learning_steps = card.learning_steps || 0;
			let steps = this.learningStepsResult;
			if (!steps) {
				steps = this.learningSteps(this.learningStepsConfig, card.state, card.learning_steps);
				this.learningStepsResult = steps;
			}
			return {
				scheduled_minutes: Math.round(Math.max(0, (_steps$grade$schedule = (_steps$grade = steps[grade]) === null || _steps$grade === void 0 ? void 0 : _steps$grade.scheduledMinutes) !== null && _steps$grade$schedule !== void 0 ? _steps$grade$schedule : 0) * SECONDS_PER_MINUTE$1) / SECONDS_PER_MINUTE$1,
				next_steps: Math.max(0, (_steps$grade$nextStep = (_steps$grade2 = steps[grade]) === null || _steps$grade2 === void 0 ? void 0 : _steps$grade2.nextStep) !== null && _steps$grade$nextStep !== void 0 ? _steps$grade$nextStep : 0)
			};
		}
		/**
		* @description This function applies the learning steps based on the current card's state and grade.
		*/
		applyLearningSteps(nextCard, grade, to_state) {
			const { scheduled_minutes, next_steps } = this.getLearningInfo(this.current, grade);
			if (scheduled_minutes > 0 && scheduled_minutes < 1440) {
				nextCard.learning_steps = next_steps;
				nextCard.scheduled_days = 0;
				nextCard.state = to_state;
				nextCard.due = date_scheduler(this.review_time, scheduled_minutes, false);
			} else {
				nextCard.state = State.Review;
				if (scheduled_minutes >= 1440) {
					nextCard.learning_steps = next_steps;
					nextCard.due = date_scheduler(this.review_time, scheduled_minutes, false);
					nextCard.scheduled_days = Math.floor(scheduled_minutes / 1440);
				} else {
					nextCard.learning_steps = 0;
					const interval = this.scheduler_next_interval(nextCard, this.elapsed_days);
					nextCard.scheduled_days = interval;
					nextCard.due = date_scheduler(this.review_time, interval, true);
				}
			}
		}
		newState(grade) {
			const exist = this.next.get(grade);
			if (exist) return exist;
			const next = this.next_ds(this.elapsed_days, grade);
			this.applyLearningSteps(next, grade, State.Learning);
			const item = {
				card: next,
				log: this.buildLog(grade)
			};
			this.next.set(grade, item);
			return item;
		}
		learningState(grade) {
			const exist = this.next.get(grade);
			if (exist) return exist;
			const next = this.next_ds(this.elapsed_days, grade);
			this.applyLearningSteps(next, grade, this.last.state);
			const item = {
				card: next,
				log: this.buildLog(grade)
			};
			this.next.set(grade, item);
			return item;
		}
		reviewState(grade) {
			const exist = this.next.get(grade);
			if (exist) return exist;
			const interval = this.elapsed_days;
			const retrievability = this.model.forgettingCurve(this.current, interval);
			const next_again = this.next_ds(interval, Rating.Again, retrievability);
			const next_hard = this.next_ds(interval, Rating.Hard, retrievability);
			const next_good = this.next_ds(interval, Rating.Good, retrievability);
			const next_easy = this.next_ds(interval, Rating.Easy, retrievability);
			this.next_interval(next_hard, next_good, next_easy, interval);
			this.next_state(next_hard, next_good, next_easy);
			this.applyLearningSteps(next_again, Rating.Again, State.Relearning);
			next_again.lapses += 1;
			const item_again = {
				card: next_again,
				log: this.buildLog(Rating.Again)
			};
			const item_hard = {
				card: next_hard,
				log: super.buildLog(Rating.Hard)
			};
			const item_good = {
				card: next_good,
				log: super.buildLog(Rating.Good)
			};
			const item_easy = {
				card: next_easy,
				log: super.buildLog(Rating.Easy)
			};
			this.next.set(Rating.Again, item_again);
			this.next.set(Rating.Hard, item_hard);
			this.next.set(Rating.Good, item_good);
			this.next.set(Rating.Easy, item_easy);
			return this.next.get(grade);
		}
		/**
		* Review next_ds
		*/
		next_ds(t, g, retrievability) {
			const next_state = this.model.step({
				memoryState: this.current,
				elapsedDays: t,
				rating: g,
				retrievability
			});
			const card = TypeConvert.card(this.current);
			card.difficulty = next_state.difficulty;
			card.stability = next_state.stability;
			return card;
		}
		/**
		* Review next_interval
		*/
		next_interval(next_hard, next_good, next_easy, interval) {
			const { maximum_interval } = this.parameters;
			const [hard_interval, good_interval, easy_interval] = calculateScheduleDays([
				this.scheduler_next_interval(next_hard, interval),
				this.scheduler_next_interval(next_good, interval),
				this.scheduler_next_interval(next_easy, interval)
			], maximum_interval);
			next_hard.scheduled_days = hard_interval;
			next_hard.due = date_scheduler(this.review_time, hard_interval, true);
			next_good.scheduled_days = good_interval;
			next_good.due = date_scheduler(this.review_time, good_interval, true);
			next_easy.scheduled_days = easy_interval;
			next_easy.due = date_scheduler(this.review_time, easy_interval, true);
		}
		scheduler_next_interval(card, elapsed_days) {
			const params = this.parameters;
			const base = this.model.nextInterval(card, params.request_retention);
			return withFuzzing(base, elapsed_days, {
				enableFuzz: params.enable_fuzz,
				maximumInterval: params.maximum_interval
			}, this._seed);
		}
		/**
		* Review next_state
		*/
		next_state(next_hard, next_good, next_easy) {
			next_hard.state = State.Review;
			next_hard.learning_steps = 0;
			next_good.state = State.Review;
			next_good.learning_steps = 0;
			next_easy.state = State.Review;
			next_easy.learning_steps = 0;
		}
	};

// src/legacy/impl/long_term_scheduler.ts
	init_state_NPwq38gs();
	var LongTermScheduler = class extends AbstractScheduler {
		newState(grade) {
			const exist = this.next.get(grade);
			if (exist) return exist;
			this.current.scheduled_days = 0;
			const first_interval = 0;
			const next_again = this.next_ds(first_interval, Rating.Again);
			const next_hard = this.next_ds(first_interval, Rating.Hard);
			const next_good = this.next_ds(first_interval, Rating.Good);
			const next_easy = this.next_ds(first_interval, Rating.Easy);
			this.next_interval(next_again, next_hard, next_good, next_easy, first_interval);
			this.next_state(next_again, next_hard, next_good, next_easy);
			this.update_next(next_again, next_hard, next_good, next_easy);
			return this.next.get(grade);
		}
		next_ds(t, g) {
			const next_state = this.model.step({
				memoryState: {
					difficulty: this.current.difficulty,
					stability: this.current.stability
				},
				elapsedDays: t,
				rating: g
			});
			const card = TypeConvert.card(this.current);
			card.difficulty = next_state.difficulty;
			card.stability = next_state.stability;
			return card;
		}
		/**
		* @see https://github.com/open-spaced-repetition/ts-fsrs/issues/98#issuecomment-2241923194
		*/
		learningState(grade) {
			return this.reviewState(grade);
		}
		reviewState(grade) {
			const exist = this.next.get(grade);
			if (exist) return exist;
			const interval = this.elapsed_days;
			const next_again = this.next_ds(interval, Rating.Again);
			const next_hard = this.next_ds(interval, Rating.Hard);
			const next_good = this.next_ds(interval, Rating.Good);
			const next_easy = this.next_ds(interval, Rating.Easy);
			this.next_interval(next_again, next_hard, next_good, next_easy, interval);
			this.next_state(next_again, next_hard, next_good, next_easy);
			next_again.lapses += 1;
			this.update_next(next_again, next_hard, next_good, next_easy);
			return this.next.get(grade);
		}
		/**
		* Review/New next_interval
		*/
		next_interval(next_again, next_hard, next_good, next_easy, interval) {
			const { maximum_interval } = this.parameters;
			const [again_interval, hard_interval, good_interval, easy_interval] = calculateScheduleDays([
				this.scheduler_next_interval(next_again, interval),
				this.scheduler_next_interval(next_hard, interval),
				this.scheduler_next_interval(next_good, interval),
				this.scheduler_next_interval(next_easy, interval)
			], maximum_interval);
			next_again.scheduled_days = again_interval;
			next_again.due = date_scheduler(this.review_time, again_interval, true);
			next_hard.scheduled_days = hard_interval;
			next_hard.due = date_scheduler(this.review_time, hard_interval, true);
			next_good.scheduled_days = good_interval;
			next_good.due = date_scheduler(this.review_time, good_interval, true);
			next_easy.scheduled_days = easy_interval;
			next_easy.due = date_scheduler(this.review_time, easy_interval, true);
		}
		scheduler_next_interval(card, elapsed_days) {
			const params = this.parameters;
			const base = this.model.nextInterval({
				stability: card.stability,
				difficulty: card.difficulty
			}, params.request_retention);
			return withFuzzing(base, elapsed_days, {
				enableFuzz: params.enable_fuzz,
				maximumInterval: params.maximum_interval
			}, this._seed);
		}
		/**
		* Review/New next_state
		*/
		next_state(next_again, next_hard, next_good, next_easy) {
			next_again.state = State.Review;
			next_again.learning_steps = 0;
			next_hard.state = State.Review;
			next_hard.learning_steps = 0;
			next_good.state = State.Review;
			next_good.learning_steps = 0;
			next_easy.state = State.Review;
			next_easy.learning_steps = 0;
		}
		update_next(next_again, next_hard, next_good, next_easy) {
			const item_again = {
				card: next_again,
				log: this.buildLog(Rating.Again)
			};
			const item_hard = {
				card: next_hard,
				log: super.buildLog(Rating.Hard)
			};
			const item_good = {
				card: next_good,
				log: super.buildLog(Rating.Good)
			};
			const item_easy = {
				card: next_easy,
				log: super.buildLog(Rating.Easy)
			};
			this.next.set(Rating.Again, item_again);
			this.next.set(Rating.Hard, item_hard);
			this.next.set(Rating.Good, item_good);
			this.next.set(Rating.Easy, item_easy);
		}
	};

// src/legacy/reschedule.ts
	init_error();
	init_state_NPwq38gs();
	init_defineProperty();
	init_objectSpread2();
	/**
	* The `Reschedule` class provides methods to handle the rescheduling of cards based on their review history.
	* determine the next review dates and update the card's state accordingly.
	*/
	var Reschedule = class {
		/**
		* Creates an instance of the `Reschedule` class.
		* @param fsrs - An instance of the FSRS class used for scheduling.
		*/
		constructor(fsrs) {
			_defineProperty(this, "fsrs", void 0);
			this.fsrs = fsrs;
		}
		/**
		* Replays a review for a card and determines the next review date based on the given rating.
		* @param card - The card being reviewed.
		* @param reviewed - The date the card was reviewed.
		* @param rating - The grade given to the card during the review.
		* @returns A `RecordLogItem` containing the updated card and review log.
		*/
		replay(card, reviewed, rating) {
			return this.fsrs.next(card, reviewed, rating);
		}
		/**
		* Processes a manual review for a card, allowing for custom state, stability, difficulty, and due date.
		* @param card - The card being reviewed.
		* @param state - The state of the card after the review.
		* @param reviewed - The date the card was reviewed.
		* @param stability - (Optional) The stability of the card.
		* @param difficulty - (Optional) The difficulty of the card.
		* @param due - (Optional) The due date for the next review.
		* @returns A `RecordLogItem` containing the updated card and review log.
		* @throws Will throw an error if the state or due date is not provided when required.
		*/
		handleManualRating(card, state, reviewed, stability, difficulty, due) {
			if (typeof state === "undefined") throw new FSRSValidationError("reschedule: state is required for manual rating");
			let log;
			let next_card;
			if (state === State.New) {
				var _ref;
				log = {
					rating: Rating.Manual,
					state,
					due: (_ref = due) !== null && _ref !== void 0 ? _ref : reviewed,
					stability: card.stability,
					difficulty: card.difficulty,
					scheduled_days: card.scheduled_days,
					learning_steps: card.learning_steps,
					review: reviewed
				};
				next_card = createEmptyCard(reviewed);
				next_card.last_review = reviewed;
			} else {
				if (typeof due === "undefined") throw new FSRSValidationError("reschedule: due is required for manual rating");
				const scheduled_days = date_diff(due, reviewed, "days");
				log = {
					rating: Rating.Manual,
					state: card.state,
					due: card.last_review || card.due,
					stability: card.stability,
					difficulty: card.difficulty,
					scheduled_days: card.scheduled_days,
					learning_steps: card.learning_steps,
					review: reviewed
				};
				next_card = _objectSpread2(_objectSpread2({}, card), {}, {
					state,
					due,
					last_review: reviewed,
					stability: stability || card.stability,
					difficulty: difficulty || card.difficulty,
					scheduled_days,
					reps: card.reps + 1
				});
			}
			return {
				card: next_card,
				log
			};
		}
		/**
		* Reschedules a card based on its review history.
		*
		* @param current_card - The card to be rescheduled.
		* @param reviews - An array of review history objects.
		* @returns An array of record log items representing the rescheduling process.
		*/
		reschedule(current_card, reviews) {
			const collections = [];
			let cur_card = createEmptyCard(current_card.due);
			for (const review of reviews) {
				let item;
				review.review = TypeConvert.time(review.review);
				if (review.rating === Rating.Manual) item = this.handleManualRating(cur_card, review.state, review.review, review.stability, review.difficulty, review.due ? TypeConvert.time(review.due) : void 0);
				else item = this.replay(cur_card, review.review, review.rating);
				collections.push(item);
				cur_card = item.card;
			}
			return collections;
		}
		calculateManualRecord(current_card, now, record_log_item, update_memory) {
			if (!record_log_item) return null;
			const { card: reschedule_card } = record_log_item;
			const cur_card = TypeConvert.card(current_card);
			if (cur_card.due.getTime() === reschedule_card.due.getTime()) return null;
			cur_card.scheduled_days = date_diff(reschedule_card.due, cur_card.due, "days");
			return this.handleManualRating(cur_card, reschedule_card.state, TypeConvert.time(now), update_memory ? reschedule_card.stability : void 0, update_memory ? reschedule_card.difficulty : void 0, reschedule_card.due);
		}
	};

// \0@oxc-project+runtime@0.157.0/helpers/esm/checkPrivateRedeclaration.js
	function _checkPrivateRedeclaration(e, t) {
		if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
	}

// \0@oxc-project+runtime@0.157.0/helpers/esm/classPrivateFieldInitSpec.js
	function _classPrivateFieldInitSpec(e, t, a) {
		_checkPrivateRedeclaration(e, t), t.set(e, a);
	}

// \0@oxc-project+runtime@0.157.0/helpers/esm/assertClassBrand.js
	function _assertClassBrand(e, t, n) {
		if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
		throw new TypeError("Private element is not present on this object");
	}

// \0@oxc-project+runtime@0.157.0/helpers/esm/classPrivateFieldGet2.js
	function _classPrivateFieldGet2(s, a) {
		return s.get(_assertClassBrand(s, a));
	}

// \0@oxc-project+runtime@0.157.0/helpers/esm/classPrivateFieldSet2.js
	function _classPrivateFieldSet2(s, a, r) {
		return s.set(_assertClassBrand(s, a), r), r;
	}

// src/legacy/fsrs.ts
	init_error();
	init_fsrs_6();
	init_model$5();
	init_state_NPwq38gs();
	init_defineProperty();
	init_objectSpread2();
	var _parameters = /* @__PURE__ */ new WeakMap();
	var _model = /* @__PURE__ */ new WeakMap();
	/**
	* @deprecated Use DefaultScheduler or defineScheduler for scheduling. Select FSRS-6 explicitly when retaining the legacy model.
	*/
	var FSRS = class {
		/** @deprecated Use DefaultScheduler(options) or defineScheduler(...).create({ config }). */
		constructor(parameters = {}) {
			_defineProperty(this, "strategyHandler", /* @__PURE__ */ new Map());
			_defineProperty(this, "Scheduler", void 0);
			_classPrivateFieldInitSpec(this, _parameters, void 0);
			_classPrivateFieldInitSpec(this, _model, void 0);
			_defineProperty(this, "prepare_parameters", (parameters) => {
				const generated = generatorParameters(parameters);
				generated.w = clipFSRS6Parameters(Array.from(generated.w), generated.relearning_steps.length, generated.enable_short_term);
				return generated;
			});
			this.parameters = parameters;
		}
		/** @deprecated Use the model property of a scheduler created with DefaultScheduler or defineScheduler. */
		get model() {
			return _classPrivateFieldGet2(_model, this);
		}
		/** @deprecated Use scheduler.config on a scheduler created with DefaultScheduler or defineScheduler. */
		get parameters() {
			return _classPrivateFieldGet2(_parameters, this);
		}
		/** @deprecated Create a new scheduler with the updated config; scheduler.config is readonly. */
		set parameters(parameters) {
			const normalized = this.prepare_parameters(parameters);
			_classPrivateFieldSet2(_parameters, this, new Proxy(normalized, this.params_handler_proxy()));
			this.rebuildModel();
			this.Scheduler = normalized.enable_short_term ? BasicScheduler : LongTermScheduler;
		}
		rebuildModel() {
			_classPrivateFieldSet2(_model, this, FSRS6Model.create({
				config: {
					weights: _classPrivateFieldGet2(_parameters, this).w,
					enableShortTerm: _classPrivateFieldGet2(_parameters, this).enable_short_term,
					numRelearningSteps: _classPrivateFieldGet2(_parameters, this).relearning_steps.length
				},
				bypass: true
			}));
		}
		params_handler_proxy() {
			const _this = this;
			return { set: (target, prop, value) => {
				if (prop === "enable_short_term") _this.Scheduler = value === true ? BasicScheduler : LongTermScheduler;
				else if (prop === "w") value = clipFSRS6Parameters(migrateFSRS6Parameters(value), target.relearning_steps.length, target.enable_short_term);
				Reflect.set(target, prop, value);
				if (prop === "enable_short_term" || prop === "w") _this.rebuildModel();
				return true;
			} };
		}
		/** @deprecated Compose policies with defineScheduler(...).use(defineMiddleware(...)). */
		useStrategy(mode, handler) {
			this.strategyHandler.set(mode, handler);
			return this;
		}
		/** @deprecated Create a new scheduler definition with only the required middleware. */
		clearStrategy(mode) {
			if (mode) this.strategyHandler.delete(mode);
			else this.strategyHandler.clear();
			return this;
		}
		getScheduler(card, now) {
			return new ((this.strategyHandler.get("Scheduler")) || this.Scheduler)(card, now, _classPrivateFieldGet2(_model, this), _classPrivateFieldGet2(_parameters, this), this.strategyHandler);
		}
		/**
		* Display the collection of cards and logs for the four scenarios after scheduling the card at the current time.
		* @param card Card to be processed
		* @param now Current time or scheduled time
		* @example
		* ```typescript
		* const card: Card = createEmptyCard(new Date());
		* const f = fsrs();
		* const recordLog = f.repeat(card, new Date());
		* ```
		* @deprecated Use scheduler.preview({ card, now }) with the new card shape.
		*/
		repeat(card, now) {
			return this.getScheduler(card, now).preview();
		}
		/**
		* Display the collection of cards and logs for the card scheduled at the current time, after applying a specific grade rating.
		* @param card Card to be processed
		* @param now Current time or scheduled time
		* @param grade Rating of the review (Again, Hard, Good, Easy)
		* @example
		* ```typescript
		* const card: Card = createEmptyCard(new Date());
		* const f = fsrs();
		* const recordLogItem = f.next(card, new Date(), Rating.Again);
		* ```
		* @deprecated Use scheduler.review({ card, now, grade }) with the new card shape.
		*/
		next(card, now, grade) {
			const instance = this.getScheduler(card, now);
			const g = TypeConvert.rating(grade);
			if (g === Rating.Manual) throw new FSRSValidationError("Cannot review a manual rating");
			return instance.review(g);
		}
		/**
		* Get the retrievability of the card
		* @param card  Card to be processed
		* @param now  Current time or scheduled time
		* @returns  The retrievability of the card
		* @deprecated Use scheduler.model.forgettingCurve(memoryState, elapsedDays). Return 0 for New cards and clamp elapsedDays to at least zero; preserve floored elapsed 24-hour days for legacy parity rather than assuming calendar-day chronology is equivalent.
		*/
		retrievability(card, now) {
			const processedCard = TypeConvert.card(card);
			now = now ? TypeConvert.time(now) : /* @__PURE__ */ new Date();
			const t = processedCard.state !== State.New ? Math.max(date_diff(now, processedCard.last_review, "days"), 0) : 0;
			return processedCard.state !== State.New ? _classPrivateFieldGet2(_model, this).forgettingCurve(processedCard, t) : 0;
		}
		/**
		*
		* @param card Card to be processed
		* @param log last review log
		* @example
		* ```typescript
		* const now = new Date();
		* const f = fsrs();
		* const emptyCard = createEmptyCard(now);
		* const repeat = f.repeat(emptyCard, now);
		* const { card, log } = repeat[Rating.Hard];
		* const rollbackCard = f.rollback(card, log);
		* ```
		* @deprecated Use scheduler.rollback({ card, revlog }) with matching new-format records.
		*/
		rollback(card, log) {
			const processedCard = TypeConvert.card(card);
			const processedLog = TypeConvert.review_log(log);
			if (processedLog.rating === Rating.Manual) throw new FSRSValidationError("Cannot rollback a manual rating");
			let last_due;
			let last_review;
			let last_lapses;
			switch (processedLog.state) {
				case State.New:
					last_due = processedLog.due;
					last_review = void 0;
					last_lapses = 0;
					break;
				case State.Learning:
				case State.Relearning:
				case State.Review:
					last_due = processedLog.review;
					last_review = processedLog.due;
					last_lapses = processedCard.lapses - (processedLog.rating === Rating.Again && processedLog.state === State.Review ? 1 : 0);
			}
			return _objectSpread2(_objectSpread2({}, processedCard), {}, {
				due: last_due,
				stability: processedLog.stability,
				difficulty: processedLog.difficulty,
				scheduled_days: processedLog.scheduled_days,
				reps: Math.max(0, processedCard.reps - 1),
				lapses: Math.max(0, last_lapses),
				learning_steps: processedLog.learning_steps,
				state: processedLog.state,
				last_review
			});
		}
		/**
		*
		* @param card Card to be processed
		* @param now Current time or scheduled time
		* @param reset_count Should the review count information(reps,lapses) be reset. (Optional)
		* @example
		* ```typescript
		* const now = new Date();
		* const f = fsrs();
		* const emptyCard = createEmptyCard(now);
		* const scheduling_cards = f.repeat(emptyCard, now);
		* const { card, log } = scheduling_cards[Rating.Hard];
		* const forgetCard = f.forget(card, new Date(), true);
		* ```
		* @deprecated Use scheduler.forget({ card, now }); configure clearStatsOnForget explicitly to preserve the desired counter behavior.
		*/
		forget(card, now, reset_count = false) {
			const processedCard = TypeConvert.card(card);
			now = TypeConvert.time(now);
			const scheduled_days = processedCard.state === State.New ? 0 : date_diff(now, processedCard.due, "days");
			const forget_log = {
				rating: Rating.Manual,
				state: processedCard.state,
				due: processedCard.due,
				stability: processedCard.stability,
				difficulty: processedCard.difficulty,
				scheduled_days,
				learning_steps: processedCard.learning_steps,
				review: now
			};
			return {
				card: _objectSpread2(_objectSpread2({}, processedCard), {}, {
					due: now,
					stability: 0,
					difficulty: 0,
					scheduled_days: 0,
					reps: reset_count ? 0 : processedCard.reps,
					lapses: reset_count ? 0 : processedCard.lapses,
					learning_steps: 0,
					state: State.New,
					last_review: processedCard.last_review
				}),
				log: forget_log
			};
		}
		/**
		* Reschedules the current card and returns the rescheduled collections and reschedule item.
		*
		* @param {CardInput | Card} current_card - The current card to be rescheduled.
		* @param {Array<FSRSHistory>} reviews - The array of FSRSHistory objects representing the reviews.
		* @param {Partial<RescheduleOptions>} options - The optional reschedule options.
		* @returns {IReschedule} - The rescheduled collections and reschedule item.
		*
		* @example
		* ```typescript
		* const f = fsrs()
		* const grades: Grade[] = [Rating.Good, Rating.Good, Rating.Good, Rating.Good]
		* const reviews_at = [
		*   new Date(2024, 8, 13),
		*   new Date(2024, 8, 13),
		*   new Date(2024, 8, 17),
		*   new Date(2024, 8, 28),
		* ]
		*
		* const reviews: FSRSHistory[] = []
		* for (let i = 0; i < grades.length; i++) {
		*   reviews.push({
		*     rating: grades[i],
		*     review: reviews_at[i],
		*   })
		* }
		*
		* const results_short = scheduler.reschedule(
		*   createEmptyCard(),
		*   reviews,
		*   {
		*     skipManual: false,
		*   }
		* )
		* console.log(results_short)
		* ```
		* @deprecated Use Reschedule from ts-fsrs/reschedule; convert history to rating/reviewTime records.
		*/
		reschedule(current_card, reviews = [], options = {}) {
			const { reviewsOrderBy, skipManual = true, now = /* @__PURE__ */ new Date(), update_memory_state: updateMemoryState = false } = options;
			if (reviewsOrderBy && typeof reviewsOrderBy === "function") reviews.sort(reviewsOrderBy);
			if (skipManual) reviews = reviews.filter((review) => review.rating !== Rating.Manual);
			const rescheduleSvc = new Reschedule(this);
			const collections = rescheduleSvc.reschedule(options.first_card || createEmptyCard(), reviews);
			const len = collections.length;
			const cur_card = TypeConvert.card(current_card);
			const manual_item = rescheduleSvc.calculateManualRecord(cur_card, now, len ? collections[len - 1] : void 0, updateMemoryState);
			return {
				collections,
				reschedule_item: manual_item !== null && manual_item !== void 0 ? manual_item : null
			};
		}
	};
	/**
	* Create a new instance of TS-FSRS
	* @deprecated Use DefaultScheduler or defineScheduler for scheduling. Select FSRS-6 explicitly when retaining the legacy model.
	* @param params FSRSParameters
	* @example
	* ```typescript
	* const f = fsrs();
	* ```
	* @example
	* ```typescript
	* const params: FSRSParameters = generatorParameters({ maximum_interval: 1000 });
	* const f = fsrs(params);
	* ```
	* @example
	* ```typescript
	* const f = fsrs({ maximum_interval: 1000 });
	* ```
	*/
	const fsrs = (params) => {
		return new FSRS(params || {});
	};

// src/middlewares/cost-adr/constants.ts
/** Default used by fsrs-rs examples/cost_adr.rs, ExampleConfig::default(). */
	const COST_ADR_DEFAULT_GOAL_COST_WEIGHT = 64;
	const COST_ADR_DEFAULT_POLICY = Object.freeze({
		coefficients: Object.freeze([
			-.202,
			9.14,
			-.0978,
			.226,
			-5.31,
			-7.44,
			24.1,
			-.375,
			1.81,
			-22.9,
			-5.82,
			22.3,
			1.72,
			-1.99,
			-19.4
		]),
		costWeightMin: 0,
		costWeightMax: 1024,
		retentionMin: .3,
		retentionMax: .995,
		bounds: Object.freeze({
			sMin: 1e-4,
			sMax: 36500,
			dMin: 1,
			dMax: 10
		})
	});

// src/middlewares/cost-adr/core.ts
	init_help();
	function evaluateCostAdrRetention(policy, memoryState, costWeight) {
		const { bounds, coefficients } = policy;
		const stability = clamp(memoryState.stability, bounds.sMin, bounds.sMax);
		const difficulty = clamp(memoryState.difficulty, bounds.dMin, bounds.dMax);
		const logMin = Math.log(bounds.sMin);
		const xs = clamp((Math.log(stability) - logMin) / (Math.log(bounds.sMax) - logMin), 0, 1);
		const xd = clamp((difficulty - bounds.dMin) / (bounds.dMax - bounds.dMin), 0, 1);
		const weight = clamp(costWeight, policy.costWeightMin, policy.costWeightMax);
		const logWeightMin = Math.log1p(policy.costWeightMin);
		const z = clamp((Math.log1p(weight) - logWeightMin) / (Math.log1p(policy.costWeightMax) - logWeightMin), 0, 1);
		const features = [
			1,
			xs,
			xd,
			xs * xd,
			xs * xs
		];
		const dot = (offset) => features.reduce((sum, feature, index) => sum + coefficients[offset + index] * feature, 0);
		const value = dot(0) - softplus(dot(5)) * z - softplus(dot(10)) * z * z;
		const exp = Math.exp(-Math.abs(value));
		const sigmoid = value >= 0 ? 1 / (1 + exp) : exp / (1 + exp);
		return clamp(policy.retentionMin + (policy.retentionMax - policy.retentionMin) * sigmoid, policy.retentionMin, policy.retentionMax);
	}
	function softplus(value) {
		if (value > 20) return value;
		if (value < -20) return Math.exp(value);
		return Math.log1p(Math.exp(value));
	}

// src/middlewares/cost-adr/schema.ts
	init_esm();
	init_schema_utils();
	const costAdrPolicySchema = defineSchema((value) => {
		if (!isObject$1(value) || !isNumberArray(value.coefficients) || value.coefficients.length !== 15 || value.coefficients.some((coefficient) => coefficient < -64 || coefficient > 64) || !isFiniteNumber(value.costWeightMin) || !isFiniteNumber(value.costWeightMax) || value.costWeightMin < 0 || value.costWeightMax <= value.costWeightMin || Math.log1p(value.costWeightMax) <= Math.log1p(value.costWeightMin) || !isFiniteNumber(value.retentionMin) || !isFiniteNumber(value.retentionMax) || value.retentionMin <= 0 || value.retentionMax <= value.retentionMin || value.retentionMax >= 1) return { issues: [{ message: "Expected valid Cost ADR policy" }] };
		const { bounds } = value;
		if (!isObject$1(bounds) || !isFiniteNumber(bounds.sMin) || !isFiniteNumber(bounds.sMax) || !isFiniteNumber(bounds.dMin) || !isFiniteNumber(bounds.dMax) || bounds.sMin <= 0 || bounds.sMax <= bounds.sMin || Math.log(bounds.sMax) <= Math.log(bounds.sMin) || bounds.dMax <= bounds.dMin || !Number.isFinite(bounds.dMax - bounds.dMin)) return { issues: [{ message: "Expected valid Cost ADR bounds" }] };
		return { value: {
			coefficients: Array.from(value.coefficients),
			costWeightMin: value.costWeightMin,
			costWeightMax: value.costWeightMax,
			retentionMin: value.retentionMin,
			retentionMax: value.retentionMax,
			bounds: {
				sMin: bounds.sMin,
				sMax: bounds.sMax,
				dMin: bounds.dMin,
				dMax: bounds.dMax
			}
		} };
	});
	const costAdrConfigSchema = defineSchema((value) => {
		if (!isObject$1(value) || !isFiniteNumber(value.goalCostWeight) || value.goalCostWeight < 0 || value.goalCostWeight > 1024) return { issues: [{ message: "Expected finite goalCostWeight in [0, 1024]" }] };
		const policy = costAdrPolicySchema["~standard"].validate(value.costAdrPolicy);
		if (policy.issues) return policy;
		return { value: {
			costAdrPolicy: policy.value,
			goalCostWeight: value.goalCostWeight
		} };
	});

// src/middlewares/cost-adr/middleware.ts
	init_esm();
	init_schema$1();
	const costAdrRetentionsSymbol = Symbol("ts-fsrs.cost-adr.retentions");
	/**
	* Use instead of fixed desired-retention middleware. Interval limits belong to
	* schedulerMaximumIntervalMiddleware.
	*/
	const schedulerCostAdrMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.cost-adr"),
		schema: { config: costAdrConfigSchema },
		handlers: { nextInterval(ctx, next) {
			var _candidate$costAdrRet;
			const { costAdrPolicy, goalCostWeight } = ctx.config;
			const candidate = ctx.candidate;
			(_candidate$costAdrRet = candidate[costAdrRetentionsSymbol]) !== null && _candidate$costAdrRet !== void 0 || (candidate[costAdrRetentionsSymbol] = {
				retentions: candidate.desiredRetention,
				lastGrade: 0
			});
			const cached = candidate[costAdrRetentionsSymbol];
			for (const grade of grades) {
				if (grade > ctx.input.grade) break;
				if (grade <= cached.lastGrade) continue;
				cached.retentions[grade] = evaluateCostAdrRetention(costAdrPolicy, parse(FSRSMemoryStateSchema, candidate.step(grade)), goalCostWeight);
				cached.lastGrade = grade;
			}
			next();
		} }
	});

// src/middlewares/desired-retention/schema.ts
	init_esm();
	const desiredRetentionConfigSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected desiredRetention in (0, 1)" }] };
		const retention = value.desiredRetention;
		const desiredRetention = {};
		if (typeof retention === "number") {
			const result = desiredRetentionSchema.safeParse(retention);
			if (!result.success) return { issues: [{ message: "Expected desiredRetention in (0, 1)" }] };
			for (const grade of grades) desiredRetention[grade] = result.data;
		} else {
			if (!isObject$1(retention)) return { issues: [{ message: "Expected desiredRetention in (0, 1)" }] };
			for (const grade of grades) {
				const result = desiredRetentionSchema.safeParse(retention[grade]);
				if (!result.success) return { issues: [{ message: "Expected desiredRetention in (0, 1)" }] };
				desiredRetention[grade] = result.data;
			}
		}
		return { value: { desiredRetention } };
	});

// src/middlewares/desired-retention/middleware.ts
	init_esm();
	const retentionInjectedSymbol = Symbol("ts-fsrs.desired-retention.injected");
	const schedulerDesiredRetentionMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.desired-retention"),
		schema: { config: desiredRetentionConfigSchema },
		handlers: { nextInterval(ctx, next) {
			const candidate = ctx.candidate;
			if (ctx.input.desiredRetention === void 0 && !candidate[retentionInjectedSymbol]) {
				for (const grade of grades) candidate.desiredRetention[grade] = ctx.config.desiredRetention[grade];
				candidate[retentionInjectedSymbol] = true;
			}
			next();
		} }
	});

// src/middlewares/fuzzing/card-id.ts
	function createCardId() {
		const crypto = globalThis.crypto;
		if (typeof (crypto === null || crypto === void 0 ? void 0 : crypto.randomUUID) === "function") return crypto.randomUUID();
		const bytes = /* @__PURE__ */ new Uint8Array(16);
		if (typeof (crypto === null || crypto === void 0 ? void 0 : crypto.getRandomValues) === "function") crypto.getRandomValues(bytes);
		else for (let index = 0; index < bytes.length; index += 1) bytes[index] = Math.floor(Math.random() * 256);
		bytes[6] = bytes[6] & 15 | 64;
		bytes[8] = bytes[8] & 63 | 128;
		const hex = Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
		return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
	}

// src/middlewares/fuzzing/schema.ts
	init_esm();
	function parseCardId(value) {
		if (typeof value === "string" && value.length > 0) return value;
		if (typeof value === "number" && Number.isFinite(value)) return value;
	}
	const fuzzingConfigSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected fuzzing config object" }] };
		const { enableFuzz, maximumInterval } = value;
		if (typeof enableFuzz !== "boolean") return { issues: [{ message: "Expected enableFuzz boolean" }] };
		if (typeof maximumInterval !== "number" || !Number.isSafeInteger(maximumInterval) || maximumInterval <= 0) return { issues: [{ message: "Expected positive integer maximumInterval" }] };
		const fractional = fractionalDaysConfigSchema["~standard"].validate(value);
		if (fractional.issues) return fractional;
		return { value: {
			enableFuzz,
			maximumInterval,
			fractionalDays: fractional.value.fractionalDays
		} };
	});
	const fuzzingCardInitInputSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected fuzzing card init input object" }] };
		if (value.cardId === void 0) return { value: {} };
		const cardId = parseCardId(value.cardId);
		return cardId === void 0 ? { issues: [{ message: "Expected new card cardId" }] } : { value: { cardId } };
	});
	const fuzzingCardFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected card cardId" }] };
		const cardId = parseCardId(value.cardId);
		if (cardId === void 0) return { issues: [{ message: "Expected card cardId" }] };
		const { reps } = value;
		if (typeof reps !== "number" || !Number.isSafeInteger(reps) || reps < 0) return { issues: [{ message: "Expected non-negative integer reps" }] };
		return { value: {
			cardId,
			reps
		} };
	});
	const fuzzingRevlogFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected revlog cardId" }] };
		const cardId = parseCardId(value.cardId);
		return cardId === void 0 ? { issues: [{ message: "Expected revlog cardId" }] } : { value: { cardId } };
	});

// src/middlewares/fuzzing/middleware.ts
	init_esm();
	const fuzzingDecoratorSymbol = Symbol("ts-fsrs.fuzzing.decorator");
	function createSchedulerFuzzingMiddleware(options = {}) {
		const { fuzzingRange = FUZZ_RANGES, rng = fnv1aMulberry32Rng } = options;
		function decorateInterval(ctx, reps) {
			if (!ctx.config.enableFuzz) return;
			const candidate = ctx.candidate;
			if (candidate[fuzzingDecoratorSymbol]) return;
			candidate[fuzzingDecoratorSymbol] = true;
			const nextInterval = candidate.nextInterval;
			const seed = `${ctx.input.card.cardId}${reps}`;
			let fuzzFactor;
			candidate.nextInterval = (memoryState, desiredRetention) => {
				var _fuzzFactor;
				const interval = nextInterval(memoryState, desiredRetention);
				if (interval < 2.5) return ctx.config.fractionalDays ? interval : Math.round(interval);
				const { minInterval, maxInterval } = getFuzzRange(interval, ctx.elapsedDays, ctx.config.maximumInterval, fuzzingRange);
				(_fuzzFactor = fuzzFactor) !== null && _fuzzFactor !== void 0 || (fuzzFactor = rng(seed)());
				return Math.floor(fuzzFactor * (maxInterval - minInterval + 1) + minInterval);
			};
		}
		return defineMiddleware({
			name: Symbol("ts-fsrs.fuzzing"),
			schema: {
				config: fuzzingConfigSchema,
				cardInitInput: fuzzingCardInitInputSchema,
				card: fuzzingCardFieldsSchema,
				revlog: fuzzingRevlogFieldsSchema
			},
			defaultValue: { card(ctx) {
				var _ctx$input$cardId;
				if (ctx.operation === "forget") return {
					cardId: ctx.input.cardId,
					reps: ctx.config.clearStatsOnForget === false ? ctx.input.reps : 0
				};
				return {
					cardId: (_ctx$input$cardId = ctx.input.cardId) !== null && _ctx$input$cardId !== void 0 ? _ctx$input$cardId : createCardId(),
					reps: 0
				};
			} },
			handlers: {
				nextInterval(ctx, next) {
					decorateInterval(ctx, ctx.input.card.reps + 1);
					if (ctx.config.enableFuzz) ctx.scheduledDays = void 0;
					next();
				},
				review(ctx, next) {
					var _ctx$result$card, _ctx$result$card$reps;
					const card = ctx.input.card;
					const reps = card.reps + 1;
					decorateInterval(ctx, reps);
					next();
					ctx.result.card.cardId = card.cardId;
					(_ctx$result$card$reps = (_ctx$result$card = ctx.result.card).reps) !== null && _ctx$result$card$reps !== void 0 || (_ctx$result$card.reps = reps);
					ctx.result.revlog.cardId = card.cardId;
				},
				rollback(ctx, next) {
					var _ctx$result$card2, _ctx$result$card2$rep;
					next();
					ctx.result.card.cardId = ctx.input.revlog.cardId;
					(_ctx$result$card2$rep = (_ctx$result$card2 = ctx.result.card).reps) !== null && _ctx$result$card2$rep !== void 0 || (_ctx$result$card2.reps = Math.max(0, ctx.input.card.reps - 1));
				}
			}
		});
	}
	const schedulerFuzzingMiddleware = createSchedulerFuzzingMiddleware();

// src/middlewares/learning-steps/middleware.ts
	init_esm();
	const MINUTES_PER_DAY = 1440;
	const SECONDS_PER_MINUTE = 60;
	const resolvedStepsSymbol = Symbol("ts-fsrs.learning-steps.resolved");
	const schedulerLearningStepsMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.learning-steps"),
		schema: {
			config: learningStepsConfigSchema,
			card: learningStepFieldsSchema,
			revlog: learningStepFieldsSchema
		},
		defaultValue: { card() {
			return { learningStep: 0 };
		} },
		handlers: {
			nextInterval: scheduleLearningSteps,
			review(ctx, next) {
				const resolved = ctx.config.enableShortTerm ? resolveLearningSteps(ctx) : void 0;
				next();
				const { card, grade } = ctx.input;
				const { graduatingInterval } = ctx.config;
				const scheduledDays = ctx.scheduledDays;
				const step = (resolved === null || resolved === void 0 ? void 0 : resolved.stepIntervals[grade]) !== void 0 ? resolved.steps[grade] : void 0;
				ctx.result.revlog.learningStep = card.learningStep;
				ctx.result.card.learningStep = 0;
				if (grade === Rating.Again && (resolved === null || resolved === void 0 ? void 0 : resolved.overridesStep[grade]) === true || scheduledDays !== void 0 && scheduledDays < graduatingInterval) {
					ctx.result.card.state = nextLearningState(card.state);
					ctx.result.card.scheduleStatus = "learning";
					if (step) ctx.result.card.learningStep = Math.max(0, step.nextStep);
				}
			},
			rollback(ctx, next) {
				next();
				ctx.result.card.learningStep = ctx.input.revlog.learningStep;
			}
		}
	});
	function scheduleLearningSteps(ctx, next) {
		if (!ctx.config.enableShortTerm) {
			next();
			return;
		}
		const resolved = resolveLearningSteps(ctx);
		next();
		const { grade } = ctx.input;
		const stepInterval = resolved.stepIntervals[grade];
		if (stepInterval !== void 0 && !resolved.overridesStep[grade]) ctx.scheduledDays = stepInterval;
		return resolved;
	}
	function resolveLearningSteps(ctx) {
		const candidate = ctx.candidate;
		const cached = candidate[resolvedStepsSymbol];
		if (cached) return cached;
		const { card } = ctx.input;
		const { config } = ctx;
		const stepList = card.state === State.Relearning || card.state === State.Review ? config.relearningSteps : config.learningSteps;
		const steps = calculateLearningSteps(config, card.state, card.learningStep);
		const stepIntervals = {};
		for (const grade of grades) {
			const step = steps[grade];
			if (!step) continue;
			const minutes = Math.round(Math.max(0, step.scheduledMinutes) * SECONDS_PER_MINUTE) / SECONDS_PER_MINUTE;
			if (minutes > 0) stepIntervals[grade] = minutes / MINUTES_PER_DAY;
		}
		const resolved = {
			steps,
			hasSteps: stepList.length > 0,
			stepIntervals,
			overridesStep: {}
		};
		candidate[resolvedStepsSymbol] = resolved;
		const nextInterval = candidate.nextInterval;
		candidate.nextInterval = (memoryState, desiredRetention) => {
			const grade = candidate.findGrade(memoryState);
			if (grade === void 0) return nextInterval(memoryState, desiredRetention);
			const interval = getLearningStepInterval(resolved, grade, config, () => nextInterval(memoryState, desiredRetention));
			const stepInterval = resolved.stepIntervals[grade];
			resolved.overridesStep[grade] = stepInterval !== void 0 && interval !== stepInterval;
			return interval;
		};
		return resolved;
	}
	/**
	* Applies steps and graduation to a grade's interval. The model interval is
	* only evaluated when a policy needs it.
	*
	* Examples with steps `['1m', '10m']` / `['10m']` and `graduatingInterval: 1`:
	*
	* | Card                | Grade | Override | Step  | Model | Interval       |
	* | ------------------- | ----- | -------- | ----- | ----- | -------------- |
	* | New                 | Good  | off      | 10m   | -     | 10m            |
	* | New                 | Again | on       | 1m    | 3s    | 1m             |
	* | New                 | Hard  | on       | 5.5m  | 14h   | 14h            |
	* | Review              | Again | on       | 10m   | 13d   | 1d (capped)    |
	* | Learning, last step | Good  | on/off   | -     | 7m    | 1d (graduates) |
	* | Review              | Good  | on/off   | -     | 2h    | 1d             |
	* | Review, empty steps | Good  | on/off   | -     | 2h    | 2h             |
	*/
	function getLearningStepInterval(resolved, grade, { allowModelOverride, graduatingInterval }, modelInterval) {
		const stepInterval = resolved.stepIntervals[grade];
		switch (grade) {
			case Rating.Again:
				if (stepInterval === void 0) return modelInterval();
				return allowModelOverride ? Math.max(stepInterval, Math.min(modelInterval(), graduatingInterval)) : stepInterval;
			default:
				if (stepInterval === void 0) return resolved.hasSteps ? Math.max(modelInterval(), graduatingInterval) : modelInterval();
				return allowModelOverride ? Math.max(stepInterval, modelInterval()) : stepInterval;
		}
	}
	function nextLearningState(state) {
		if (state === State.New) return State.Learning;
		if (state === State.Review) return State.Relearning;
		return state;
	}

// src/middlewares/leech/schema.ts
	init_esm();
	const DEFAULT_LEECH_THRESHOLD = 0;
	const leechConfigSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected leech config object" }] };
		const leechThreshold = value.leechThreshold === void 0 ? 0 : value.leechThreshold;
		if (typeof leechThreshold !== "number" || !Number.isSafeInteger(leechThreshold) || leechThreshold < 0) return { issues: [{ message: "Expected non-negative integer leechThreshold" }] };
		return { value: { leechThreshold } };
	});
	const leechCardFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected leech card fields" }] };
		const { lapses } = value;
		if (typeof lapses !== "number" || !Number.isSafeInteger(lapses) || lapses < 0) return { issues: [{ message: "Expected non-negative integer lapses" }] };
		return { value: { lapses } };
	});

// src/middlewares/leech/middleware.ts
	init_esm();
	/** Register before middleware that writes scheduleStatus after next(). */
	const schedulerLeechMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.leech"),
		scheduleStatus: ["suspended"],
		schema: {
			config: leechConfigSchema,
			card: leechCardFieldsSchema
		},
		defaultValue: { card(ctx) {
			return { lapses: ctx.operation === "forget" && ctx.config.clearStatsOnForget === false ? ctx.input.lapses : 0 };
		} },
		handlers: {
			review(ctx, next) {
				var _ctx$result$card, _ctx$result$card$laps;
				next();
				const card = ctx.input.card;
				const isLapse = card.state === State.Review && ctx.input.grade === Rating.Again;
				(_ctx$result$card$laps = (_ctx$result$card = ctx.result.card).lapses) !== null && _ctx$result$card$laps !== void 0 || (_ctx$result$card.lapses = isLapse ? card.lapses + 1 : card.lapses);
				const { lapses } = ctx.result.card;
				const { leechThreshold } = ctx.config;
				if (isLapse && leechThreshold > 0 && lapses % leechThreshold === 0) ctx.result.card.scheduleStatus = "suspended";
			},
			rollback(ctx, next) {
				var _ctx$result$card2, _ctx$result$card2$lap;
				next();
				const card = ctx.input.card;
				const revlog = ctx.input.revlog;
				const isLapse = revlog.rating === Rating.Again && revlog.state === State.Review;
				(_ctx$result$card2$lap = (_ctx$result$card2 = ctx.result.card).lapses) !== null && _ctx$result$card2$lap !== void 0 || (_ctx$result$card2.lapses = Math.max(0, card.lapses - (isLapse ? 1 : 0)));
			}
		}
	});

// src/middlewares/monotonic-interval/schema.ts
	init_esm();
	const DEFAULT_MAXIMUM_INTERVAL = 36500;
	const monotonicIntervalConfigSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected monotonic interval config" }] };
		const maximumInterval = value.maximumInterval === void 0 ? DEFAULT_MAXIMUM_INTERVAL : value.maximumInterval;
		if (typeof maximumInterval !== "number" || !Number.isSafeInteger(maximumInterval) || maximumInterval <= 0) return { issues: [{ message: "Expected positive integer maximumInterval" }] };
		return { value: { maximumInterval } };
	});

// src/middlewares/maximum-interval/middleware.ts
	init_esm();
	/** Register after learning steps so explicit steps can keep their exact delay. */
	const schedulerMaximumIntervalMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.maximum-interval"),
		schema: { config: monotonicIntervalConfigSchema },
		handlers: { nextInterval(ctx, next) {
			next();
			if (ctx.scheduledDays !== void 0) ctx.scheduledDays = Math.min(ctx.scheduledDays, ctx.config.maximumInterval);
		} }
	});

// src/middlewares/monotonic-interval/middleware.ts
	init_esm();
	/** Register after fuzzing and learning steps, when present. */
	const schedulerMonotonicIntervalMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.monotonic-interval"),
		schema: { config: monotonicIntervalConfigSchema },
		handlers: { nextInterval(ctx, next) {
			const { grade } = ctx.input;
			const interval = (rating) => ctx.candidate.nextInterval(ctx.candidate.step(rating), parse(desiredRetentionSchema, ctx.candidate.desiredRetention[rating]));
			const schedule = (...candidates) => calculateScheduleDay(candidates, ctx.config.maximumInterval);
			next();
			const scheduledDays = ctx.scheduledDays;
			switch (grade) {
				case Rating.Again:
					ctx.scheduledDays = schedule(scheduledDays);
					break;
				case Rating.Hard:
					ctx.scheduledDays = schedule(interval(Rating.Again), scheduledDays);
					break;
				case Rating.Good:
					ctx.scheduledDays = schedule(interval(Rating.Again), interval(Rating.Hard), scheduledDays);
					break;
				case Rating.Easy: ctx.scheduledDays = schedule(interval(Rating.Again), interval(Rating.Hard), interval(Rating.Good), scheduledDays);
			}
		} }
	});

// src/middlewares/scheduled-days/schema.ts
	init_esm();
	const scheduledDaysFieldsSchema = defineSchema((value) => {
		if (!isObject$1(value)) return { issues: [{ message: "Expected object with scheduledDays" }] };
		const scheduledDays = scheduledDaysSchema.safeParse(value.scheduledDays);
		if (!scheduledDays.success) return scheduledDays;
		return { value: { scheduledDays: scheduledDays.data } };
	});

// src/middlewares/scheduled-days/middleware.ts
	init_esm();
	/** Register before interval middleware so it records their final value on unwind. */
	const schedulerScheduledDaysMiddleware = defineMiddleware({
		name: Symbol("ts-fsrs.scheduled-days"),
		schema: {
			config: fractionalDaysConfigSchema,
			card: scheduledDaysFieldsSchema,
			revlog: scheduledDaysFieldsSchema
		},
		defaultValue: { card() {
			return { scheduledDays: 0 };
		} },
		handlers: {
			review(ctx, next) {
				var _ctx$scheduledDays;
				const previousScheduledDays = ctx.input.card.scheduledDays;
				next();
				const days = Math.max(0, (_ctx$scheduledDays = ctx.scheduledDays) !== null && _ctx$scheduledDays !== void 0 ? _ctx$scheduledDays : 0);
				ctx.result.card.scheduledDays = ctx.config.fractionalDays ? days : Math.floor(days);
				ctx.result.revlog.scheduledDays = previousScheduledDays;
			},
			rollback(ctx, next) {
				next();
				ctx.result.card.scheduledDays = ctx.input.revlog.scheduledDays;
			}
		}
	});

// src/models/fsrs-3/algorithm.ts
	function forgetting_curve$3(elapsed_days, stability) {
		return roundTo(Math.pow(.9, elapsed_days / stability), 8);
	}
	var FSRS3Algorithm;
	var init_algorithm$4 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_defineProperty();
		FSRS3Algorithm = class {
			constructor(weights, bounds) {
				this.weights = weights;
				this.bounds = bounds;
				_defineProperty(this, "forgetting_curve", forgetting_curve$3);
				if (!Array.isArray(weights) || weights.length !== 13) throw new FSRSValidationError(`FSRS3Algorithm requires exactly 13 weights, but received ${weights === null || weights === void 0 ? void 0 : weights.length}`);
			}
			init_stability(g) {
				const w = this.weights;
				return clamp(w[0] + (g - 1) * w[1], this.bounds.sMin, this.bounds.sMax);
			}
			init_difficulty(g) {
				const w = this.weights;
				return clamp(w[2] + (g - 3) * w[3], this.bounds.dMin, this.bounds.dMax);
			}
			next_interval(s, desired_retention) {
				if (!Number.isFinite(desired_retention) || desired_retention <= 0 || desired_retention > 1) throw new FSRSValidationError("Desired retention rate should be in the range (0,1]");
				const intervalModifier = Math.log(desired_retention) / Math.log(.9);
				return roundTo(Math.max(Math.round(s * intervalModifier), 1), 8);
			}
			next_difficulty(d, g) {
				const w = this.weights;
				const next_d = d + w[4] * (g - 3);
				return roundTo(clamp(this.mean_reversion(w[2], next_d), this.bounds.dMin, this.bounds.dMax), 8);
			}
			mean_reversion(init, current) {
				const w = this.weights;
				return roundTo(w[5] * init + (1 - w[5]) * current, 8);
			}
			next_recall_stability(d, s, r) {
				const w = this.weights;
				return roundTo(clamp(s * (1 + Math.exp(w[6]) * (11 - d) * Math.pow(s, w[7]) * (Math.exp((1 - r) * w[8]) - 1)), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_forget_stability(d, s, r) {
				const w = this.weights;
				return roundTo(clamp(w[9] * Math.pow(d, w[10]) * Math.pow(s, w[11]) * Math.exp((1 - r) * w[12]), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_state(memory_state, t, g, r) {
				const { difficulty: d, stability: s } = memory_state !== null && memory_state !== void 0 ? memory_state : {
					difficulty: 0,
					stability: 0
				};
				if (t < 0) throw new FSRSValidationError(`Invalid delta_t "${t}"`);
				if (g < 0 || g > 4) throw new FSRSValidationError(`Invalid grade "${g}"`);
				if (g === Rating.Manual) return {
					difficulty: d,
					stability: s
				};
				const grade = g;
				if (d === 0 && s === 0) return {
					difficulty: this.init_difficulty(grade),
					stability: this.init_stability(grade)
				};
				if (d < this.bounds.dMin || s < this.bounds.sMin) throw new FSRSValidationError(`Invalid memory state { difficulty: ${d}, stability: ${s} }`);
				r = typeof r === "number" ? r : this.forgetting_curve(t, s);
				const new_d = this.next_difficulty(d, grade);
				return {
					difficulty: new_d,
					stability: grade === Rating.Again ? this.next_forget_stability(new_d, s, r) : this.next_recall_stability(new_d, s, r)
				};
			}
		};
	}));

// src/models/fsrs-3/constants.ts
	var FSRS3_MODEL_BOUNDS, FSRS3_DEFAULT_WEIGHTS, FSRS3ParameterBounds;
	var init_constants$3 = __esmMin((() => {
		FSRS3_MODEL_BOUNDS = Object.freeze({
			sMin: .01,
			sMax: 36500,
			dMin: 1,
			dMax: 10
		});
		FSRS3_DEFAULT_WEIGHTS = Object.freeze([
			.9605,
			1.7234,
			4.8527,
			-1.1917,
			-1.2956,
			.0573,
			1.7352,
			-.1673,
			1.065,
			1.8907,
			-.3832,
			.5867,
			1.0721
		]);
		FSRS3ParameterBounds = () => [
			[.1, 10],
			[.1, 5],
			[FSRS3_MODEL_BOUNDS.dMin, FSRS3_MODEL_BOUNDS.dMax],
			[-5, -.1],
			[-5, -.1],
			[.05, .5],
			[0, 2],
			[-.8, -.15],
			[.01, 1.5],
			[.5, 5],
			[-2, -.01],
			[.01, .9],
			[.01, 2]
		];
	}));

// src/models/fsrs-3/parameters.ts
	var clipFSRS3Parameters, checkFSRS3Parameters, migrateFSRS3Parameters, fsrs3ConfigSchema;
	var init_parameters$4 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_schema_utils();
		init_constants$3();
		clipFSRS3Parameters = (parameters) => {
			return FSRS3ParameterBounds().slice(0, parameters.length).map(([min, max], index) => {
				var _parameters$index;
				return clamp((_parameters$index = parameters[index]) !== null && _parameters$index !== void 0 ? _parameters$index : 0, min, max);
			});
		};
		checkFSRS3Parameters = (parameters) => {
			const clipped = clipFSRS3Parameters(Array.from(parameters));
			if (!(parameters.length === FSRS3_DEFAULT_WEIGHTS.length && clipped.every((value, index) => value === parameters[index]))) throw new FSRSValidationError("Expected FSRS3 weights within model bounds.");
			return parameters;
		};
		migrateFSRS3Parameters = (parameters) => {
			if (!Array.isArray(parameters) || parameters.length === 0) return [...FSRS3_DEFAULT_WEIGHTS];
			return parameters.slice(0, FSRS3_DEFAULT_WEIGHTS.length);
		};
		fsrs3ConfigSchema = defineSchema((value) => {
			if (isObject$1(value) && isNumberArray(value.weights)) return { value: { weights: value.weights } };
			return { issues: [{ message: "Expected FSRS3 config" }] };
		});
	}));

// src/models/fsrs-3/model.ts
	var createFSRS3Model, FSRS3Model;
	var init_model$4 = __esmMin((() => {
		init_esm();
		init_kit();
		init_algorithm$4();
		init_constants$3();
		init_parameters$4();
		createFSRS3Model = (config) => {
			const bounds = FSRS3_MODEL_BOUNDS;
			const algo = new FSRS3Algorithm(config.weights, bounds);
			const step = ({ memoryState, rating, elapsedDays, retrievability }) => {
				return algo.next_state(memoryState, elapsedDays, rating, retrievability);
			};
			const nextInterval = (memoryState, desiredRetention) => {
				return algo.next_interval(memoryState.stability, desiredRetention);
			};
			const forgettingCurve = (memoryState, elapsedDays) => {
				return algo.forgetting_curve(elapsedDays, memoryState.stability);
			};
			const forward = ({ history, initialState }) => {
				const states = [];
				let memoryState = initialState || null;
				for (const review of history) {
					memoryState = step({
						memoryState,
						rating: review.rating,
						elapsedDays: review.deltaT
					});
					states.push(memoryState);
				}
				return states;
			};
			return {
				config,
				bounds,
				algorithm: algo,
				step,
				nextInterval,
				forgettingCurve,
				forward
			};
		};
		FSRS3Model = defineModel({
			name: "fsrs-3",
			schema: {
				config: fsrs3ConfigSchema,
				memoryState: FSRSMemoryStateSchema
			},
			defaultValue: { memoryState() {
				return {
					stability: 0,
					difficulty: 0
				};
			} },
			create({ config, migrate = true, clip = true, check = true, bypass = false }) {
				if (bypass) return createFSRS3Model(config);
				let weights = migrate ? migrateFSRS3Parameters(config.weights) : config.weights;
				if (clip && Array.isArray(weights)) weights = clipFSRS3Parameters(weights);
				if (check) checkFSRS3Parameters(weights);
				const $config = fsrs3ConfigSchema.parse({ weights });
				return createFSRS3Model(Object.freeze($config));
			}
		});
	}));

// src/models/fsrs-3/index.ts
	var fsrs_3_exports = /* @__PURE__ */ __exportAll({
		FSRS3Algorithm: () => FSRS3Algorithm,
		FSRS3Model: () => FSRS3Model,
		FSRS3ParameterBounds: () => FSRS3ParameterBounds,
		FSRS3_DEFAULT_WEIGHTS: () => FSRS3_DEFAULT_WEIGHTS,
		FSRS3_MODEL_BOUNDS: () => FSRS3_MODEL_BOUNDS,
		checkFSRS3Parameters: () => checkFSRS3Parameters,
		clipFSRS3Parameters: () => clipFSRS3Parameters,
		forgettingCurve: () => forgetting_curve$3,
		fsrs3ConfigSchema: () => fsrs3ConfigSchema,
		migrateFSRS3Parameters: () => migrateFSRS3Parameters
	});
	var init_fsrs_3 = __esmMin((() => {
		init_algorithm$4();
		init_constants$3();
		init_model$4();
		init_parameters$4();
	}));

// src/models/fsrs-4/algorithm.ts
	function forgetting_curve$2(elapsed_days, stability) {
		return roundTo(Math.pow(1 + elapsed_days / (9 * stability), -1), 8);
	}
	var FSRS4Algorithm;
	var init_algorithm$3 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_defineProperty();
		FSRS4Algorithm = class {
			constructor(weights, bounds) {
				this.weights = weights;
				this.bounds = bounds;
				_defineProperty(this, "forgetting_curve", forgetting_curve$2);
				if (!Array.isArray(weights) || weights.length !== 17) throw new FSRSValidationError(`FSRS4Algorithm requires exactly 17 weights, but received ${weights === null || weights === void 0 ? void 0 : weights.length}`);
			}
			init_stability(g) {
				return clamp(this.weights[g - 1], this.bounds.sMin, this.bounds.sMax);
			}
			init_difficulty(g) {
				const w = this.weights;
				const d = w[4] - (g - 3) * w[5];
				return clamp(roundTo(d, 8), this.bounds.dMin, this.bounds.dMax);
			}
			next_interval(s, desired_retention) {
				if (!Number.isFinite(desired_retention) || desired_retention <= 0 || desired_retention > 1) throw new FSRSValidationError("Requested retention rate should be in the range (0,1]");
				const intervalModifier = roundTo(9 * (1 / desired_retention - 1), 8);
				return Math.max(Math.round(s * intervalModifier), 1);
			}
			next_difficulty(d, g) {
				const next_d = d - this.weights[6] * (g - 3);
				return clamp(this.mean_reversion(this.weights[4], next_d), this.bounds.dMin, this.bounds.dMax);
			}
			mean_reversion(init, current) {
				const w = this.weights;
				return roundTo(w[7] * init + (1 - w[7]) * current, 8);
			}
			next_recall_stability(d, s, r, g) {
				const w = this.weights;
				const hard_penalty = Rating.Hard === g ? w[15] : 1;
				const easy_bound = Rating.Easy === g ? w[16] : 1;
				return roundTo(clamp(s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp((1 - r) * w[10]) - 1) * hard_penalty * easy_bound), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_forget_stability(d, s, r) {
				const w = this.weights;
				return roundTo(clamp(w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_state(memory_state, t, g, r) {
				const { difficulty: d, stability: s } = memory_state !== null && memory_state !== void 0 ? memory_state : {
					difficulty: 0,
					stability: 0
				};
				if (t < 0) throw new FSRSValidationError(`Invalid delta_t "${t}"`);
				if (g < 0 || g > 4) throw new FSRSValidationError(`Invalid grade "${g}"`);
				if (g === Rating.Manual) return {
					difficulty: d,
					stability: s
				};
				const grade = g;
				if (d === 0 && s === 0) return {
					difficulty: this.init_difficulty(grade),
					stability: this.init_stability(grade)
				};
				if (d < this.bounds.dMin || s < this.bounds.sMin) throw new FSRSValidationError(`Invalid memory state { difficulty: ${d}, stability: ${s} }`);
				r = typeof r === "number" ? r : this.forgetting_curve(t, s);
				const new_s = grade === Rating.Again ? this.next_forget_stability(d, s, r) : this.next_recall_stability(d, s, r, grade);
				return {
					difficulty: this.next_difficulty(d, grade),
					stability: new_s
				};
			}
		};
	}));

// src/models/fsrs-4/constants.ts
	var FSRS4_MODEL_BOUNDS, FSRS4_DEFAULT_WEIGHTS, FSRS4ParameterBounds;
	var init_constants$2 = __esmMin((() => {
		FSRS4_MODEL_BOUNDS = Object.freeze({
			sMin: .01,
			sMax: 36500,
			dMin: 1,
			dMax: 10
		});
		FSRS4_DEFAULT_WEIGHTS = Object.freeze([
			.4,
			.9,
			2.3,
			10.9,
			4.93,
			.94,
			.86,
			.01,
			1.49,
			.14,
			.94,
			2.18,
			.05,
			.34,
			1.26,
			.29,
			2.61
		]);
		FSRS4ParameterBounds = () => [
			[FSRS4_MODEL_BOUNDS.sMin, FSRS4_MODEL_BOUNDS.sMax],
			[FSRS4_MODEL_BOUNDS.sMin, FSRS4_MODEL_BOUNDS.sMax],
			[FSRS4_MODEL_BOUNDS.sMin, FSRS4_MODEL_BOUNDS.sMax],
			[FSRS4_MODEL_BOUNDS.sMin, FSRS4_MODEL_BOUNDS.sMax],
			[1, 10],
			[.1, 5],
			[.1, 5],
			[0, .5],
			[0, 3],
			[.1, .8],
			[.01, 2.5],
			[.5, 5],
			[.01, .2],
			[.01, .9],
			[.01, 2],
			[0, 1],
			[1, 4]
		];
	}));

// src/models/fsrs-4/parameters.ts
	var clipFSRS4Parameters, checkFSRS4Parameters, migrateFSRS4Parameters, fsrs4ConfigSchema;
	var init_parameters$3 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_schema_utils();
		init_constants$2();
		clipFSRS4Parameters = (parameters) => {
			return FSRS4ParameterBounds().slice(0, parameters.length).map(([min, max], index) => {
				var _parameters$index;
				return clamp((_parameters$index = parameters[index]) !== null && _parameters$index !== void 0 ? _parameters$index : 0, min, max);
			});
		};
		checkFSRS4Parameters = (parameters) => {
			const clipped = clipFSRS4Parameters(Array.from(parameters));
			if (!(parameters.length === FSRS4_DEFAULT_WEIGHTS.length && clipped.every((value, index) => value === parameters[index]))) throw new FSRSValidationError("Expected FSRS4 weights within model bounds.");
			return parameters;
		};
		migrateFSRS4Parameters = (parameters) => {
			if (!Array.isArray(parameters) || parameters.length === 0) return [...FSRS4_DEFAULT_WEIGHTS];
			return parameters.slice(0, FSRS4_DEFAULT_WEIGHTS.length);
		};
		fsrs4ConfigSchema = defineSchema((value) => {
			if (isObject$1(value) && isNumberArray(value.weights)) return { value: { weights: value.weights } };
			return { issues: [{ message: "Expected FSRS4 config" }] };
		});
	}));

// src/models/fsrs-4/model.ts
	var createFSRS4Model, FSRS4Model;
	var init_model$3 = __esmMin((() => {
		init_esm();
		init_kit();
		init_algorithm$3();
		init_constants$2();
		init_parameters$3();
		createFSRS4Model = (config) => {
			const bounds = FSRS4_MODEL_BOUNDS;
			const algo = new FSRS4Algorithm(config.weights, FSRS4_MODEL_BOUNDS);
			const step = ({ memoryState, rating, elapsedDays, retrievability }) => {
				return algo.next_state(memoryState, elapsedDays, rating, retrievability);
			};
			const nextInterval = (memoryState, desiredRetention) => {
				return algo.next_interval(memoryState.stability, desiredRetention);
			};
			const forgettingCurve = (memoryState, elapsedDays) => {
				return algo.forgetting_curve(elapsedDays, memoryState.stability);
			};
			const forward = ({ history, initialState }) => {
				const states = [];
				let memoryState = initialState || null;
				for (const review of history) {
					memoryState = step({
						memoryState,
						rating: review.rating,
						elapsedDays: review.deltaT
					});
					states.push(memoryState);
				}
				return states;
			};
			return {
				config,
				bounds,
				algorithm: algo,
				step,
				nextInterval,
				forgettingCurve,
				forward
			};
		};
		FSRS4Model = defineModel({
			name: "fsrs-4",
			schema: {
				config: fsrs4ConfigSchema,
				memoryState: FSRSMemoryStateSchema
			},
			defaultValue: { memoryState() {
				return {
					stability: 0,
					difficulty: 0
				};
			} },
			create({ config, migrate = true, clip = true, check = true, bypass = false }) {
				if (bypass) return createFSRS4Model(config);
				let weights = migrate ? migrateFSRS4Parameters(config.weights) : config.weights;
				if (clip && Array.isArray(weights)) weights = clipFSRS4Parameters(weights);
				if (check) checkFSRS4Parameters(weights);
				const $config = fsrs4ConfigSchema.parse({ weights });
				return createFSRS4Model(Object.freeze($config));
			}
		});
	}));

// src/models/fsrs-4/index.ts
	var fsrs_4_exports = /* @__PURE__ */ __exportAll({
		FSRS4Algorithm: () => FSRS4Algorithm,
		FSRS4Model: () => FSRS4Model,
		FSRS4_DEFAULT_WEIGHTS: () => FSRS4_DEFAULT_WEIGHTS,
		FSRS4_MODEL_BOUNDS: () => FSRS4_MODEL_BOUNDS,
		checkFSRS4Parameters: () => checkFSRS4Parameters,
		clipFSRS4Parameters: () => clipFSRS4Parameters,
		forgettingCurve: () => forgetting_curve$2,
		fsrs4ConfigSchema: () => fsrs4ConfigSchema,
		migrateFSRS4Parameters: () => migrateFSRS4Parameters
	});
	var init_fsrs_4 = __esmMin((() => {
		init_algorithm$3();
		init_constants$2();
		init_model$3();
		init_parameters$3();
	}));

// src/models/fsrs-4dot5/constants.ts
	var FSRS4Dot5_DECAY, FSRS4Dot5_FACTOR, INIT_S_MAX$2, FSRS4Dot5_MODEL_BOUNDS, FSRS4Dot5_DEFAULT_WEIGHTS, FSRS4Dot5ParameterBounds;
	var init_constants$1 = __esmMin((() => {
		FSRS4Dot5_DECAY = .5;
		FSRS4Dot5_FACTOR = 19 / 81;
		INIT_S_MAX$2 = 100;
		FSRS4Dot5_MODEL_BOUNDS = Object.freeze({
			sMin: .01,
			sMax: 36500,
			dMin: 1,
			dMax: 10
		});
		FSRS4Dot5_DEFAULT_WEIGHTS = Object.freeze([
			.4872,
			1.4003,
			3.7145,
			13.8206,
			5.1618,
			1.2298,
			.8975,
			.031,
			1.6474,
			.1367,
			1.0461,
			2.1072,
			.0793,
			.3246,
			1.587,
			.2272,
			2.8755
		]);
		FSRS4Dot5ParameterBounds = () => [
			[FSRS4Dot5_MODEL_BOUNDS.sMin, 100],
			[FSRS4Dot5_MODEL_BOUNDS.sMin, 100],
			[FSRS4Dot5_MODEL_BOUNDS.sMin, 100],
			[FSRS4Dot5_MODEL_BOUNDS.sMin, 100],
			[0, FSRS4Dot5_MODEL_BOUNDS.dMax],
			[.01, 5],
			[.01, 5],
			[0, .8],
			[0, 6],
			[0, .8],
			[.01, 5],
			[.2, 6],
			[.01, .4],
			[.01, .9],
			[.01, 4],
			[0, 1],
			[1, 10]
		];
	}));

// src/models/fsrs-4dot5/algorithm.ts
	function forgetting_curve$1(elapsed_days, stability) {
		return roundTo(Math.pow(1 + FSRS4Dot5_FACTOR * elapsed_days / stability, -FSRS4Dot5_DECAY), 8);
	}
	var FSRS4Dot5Algorithm;
	var init_algorithm$2 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_constants$1();
		init_defineProperty();
		FSRS4Dot5Algorithm = class {
			constructor(weights, bounds) {
				this.weights = weights;
				this.bounds = bounds;
				_defineProperty(this, "forgetting_curve", forgetting_curve$1);
				if (!Array.isArray(weights) || weights.length !== 17) throw new FSRSValidationError(`FSRS4Dot5Algorithm requires exactly 17 weights, but received ${weights === null || weights === void 0 ? void 0 : weights.length}`);
			}
			init_stability(g) {
				return clamp(this.weights[g - 1], this.bounds.sMin, this.bounds.sMax);
			}
			init_difficulty(g) {
				const w = this.weights;
				const d = w[4] - (g - 3) * w[5];
				return clamp(roundTo(d, 8), this.bounds.dMin, this.bounds.dMax);
			}
			next_interval(s, desired_retention) {
				if (!Number.isFinite(desired_retention) || desired_retention <= 0 || desired_retention > 1) throw new FSRSValidationError("Desired retention rate should be in the range (0,1]");
				const intervalModifier = roundTo((Math.pow(desired_retention, 1 / -FSRS4Dot5_DECAY) - 1) / FSRS4Dot5_FACTOR, 8);
				return Math.max(Math.round(s * intervalModifier), 1);
			}
			next_difficulty(d, g) {
				const next_d = d - this.weights[6] * (g - 3);
				return clamp(this.mean_reversion(this.weights[4], next_d), this.bounds.dMin, this.bounds.dMax);
			}
			mean_reversion(init, current) {
				const w = this.weights;
				return roundTo(w[7] * init + (1 - w[7]) * current, 8);
			}
			next_recall_stability(d, s, r, g) {
				const w = this.weights;
				const hard_penalty = Rating.Hard === g ? w[15] : 1;
				const easy_bound = Rating.Easy === g ? w[16] : 1;
				return roundTo(clamp(s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp((1 - r) * w[10]) - 1) * hard_penalty * easy_bound), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_forget_stability(d, s, r) {
				const w = this.weights;
				const next_s = w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]);
				return roundTo(clamp(Math.min(next_s, s), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_state(memory_state, t, g, r) {
				const { difficulty: d, stability: s } = memory_state !== null && memory_state !== void 0 ? memory_state : {
					difficulty: 0,
					stability: 0
				};
				if (t < 0) throw new FSRSValidationError(`Invalid delta_t "${t}"`);
				if (g < 0 || g > 4) throw new FSRSValidationError(`Invalid grade "${g}"`);
				if (g === Rating.Manual) return {
					difficulty: d,
					stability: s
				};
				const grade = g;
				if (d === 0 && s === 0) return {
					difficulty: this.init_difficulty(grade),
					stability: this.init_stability(grade)
				};
				if (d < this.bounds.dMin || s < this.bounds.sMin) throw new FSRSValidationError(`Invalid memory state { difficulty: ${d}, stability: ${s} }`);
				r = typeof r === "number" ? r : this.forgetting_curve(t, s);
				const new_s = g === Rating.Again ? this.next_forget_stability(d, s, r) : this.next_recall_stability(d, s, r, grade);
				return {
					difficulty: this.next_difficulty(d, grade),
					stability: new_s
				};
			}
		};
	}));

// src/models/fsrs-4dot5/parameters.ts
	var clipFSRS4Dot5Parameters, checkFSRS4Dot5Parameters, migrateFSRS4Dot5Parameters, fsrs4Dot5ConfigSchema;
	var init_parameters$2 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_schema_utils();
		init_constants$1();
		clipFSRS4Dot5Parameters = (parameters) => {
			return FSRS4Dot5ParameterBounds().slice(0, parameters.length).map(([min, max], index) => clamp(parameters[index] || 0, min, max));
		};
		checkFSRS4Dot5Parameters = (parameters) => {
			const clipped = clipFSRS4Dot5Parameters(Array.from(parameters));
			if (!(parameters.length === FSRS4Dot5_DEFAULT_WEIGHTS.length && clipped.every((value, index) => value === parameters[index]))) throw new FSRSValidationError("Expected FSRS4.5 weights within model bounds.");
			return parameters;
		};
		migrateFSRS4Dot5Parameters = (parameters) => {
			if (!Array.isArray(parameters) || parameters.length === 0) return [...FSRS4Dot5_DEFAULT_WEIGHTS];
			return parameters.slice(0, FSRS4Dot5_DEFAULT_WEIGHTS.length);
		};
		fsrs4Dot5ConfigSchema = defineSchema((value) => {
			if (isObject$1(value) && isNumberArray(value.weights)) return { value: { weights: value.weights } };
			return { issues: [{ message: "Expected FSRS4.5 config" }] };
		});
	}));

// src/models/fsrs-4dot5/model.ts
	var createFSRS4Dot5Model, FSRS4Dot5Model;
	var init_model$2 = __esmMin((() => {
		init_esm();
		init_kit();
		init_algorithm$2();
		init_constants$1();
		init_parameters$2();
		createFSRS4Dot5Model = (config) => {
			const bounds = FSRS4Dot5_MODEL_BOUNDS;
			const algo = new FSRS4Dot5Algorithm(config.weights, FSRS4Dot5_MODEL_BOUNDS);
			const step = ({ memoryState, rating, elapsedDays, retrievability }) => {
				return algo.next_state(memoryState, elapsedDays, rating, retrievability);
			};
			const nextInterval = (memoryState, desiredRetention) => {
				return algo.next_interval(memoryState.stability, desiredRetention);
			};
			const forgettingCurve = (memoryState, elapsedDays) => {
				return algo.forgetting_curve(elapsedDays, memoryState.stability);
			};
			const forward = ({ history, initialState }) => {
				const states = [];
				let memoryState = initialState || null;
				for (const review of history) {
					memoryState = step({
						memoryState,
						rating: review.rating,
						elapsedDays: review.deltaT
					});
					states.push(memoryState);
				}
				return states;
			};
			return {
				config,
				bounds,
				algorithm: algo,
				step,
				nextInterval,
				forgettingCurve,
				forward
			};
		};
		FSRS4Dot5Model = defineModel({
			name: "fsrs-4dot5",
			schema: {
				config: fsrs4Dot5ConfigSchema,
				memoryState: FSRSMemoryStateSchema
			},
			defaultValue: { memoryState() {
				return {
					stability: 0,
					difficulty: 0
				};
			} },
			create({ config, migrate = true, clip = true, check = true, bypass = false }) {
				if (bypass) return createFSRS4Dot5Model(config);
				let weights = migrate ? migrateFSRS4Dot5Parameters(config.weights) : config.weights;
				if (clip && Array.isArray(weights)) weights = clipFSRS4Dot5Parameters(weights);
				if (check) checkFSRS4Dot5Parameters(weights);
				const $config = fsrs4Dot5ConfigSchema.parse({ weights });
				return createFSRS4Dot5Model(Object.freeze($config));
			}
		});
	}));

// src/models/fsrs-4dot5/index.ts
	var fsrs_4dot5_exports = /* @__PURE__ */ __exportAll({
		FSRS4Dot5Algorithm: () => FSRS4Dot5Algorithm,
		FSRS4Dot5Model: () => FSRS4Dot5Model,
		FSRS4Dot5_DECAY: () => FSRS4Dot5_DECAY,
		FSRS4Dot5_DEFAULT_WEIGHTS: () => FSRS4Dot5_DEFAULT_WEIGHTS,
		FSRS4Dot5_FACTOR: () => FSRS4Dot5_FACTOR,
		FSRS4Dot5_MODEL_BOUNDS: () => FSRS4Dot5_MODEL_BOUNDS,
		checkFSRS4Dot5Parameters: () => checkFSRS4Dot5Parameters,
		clipFSRS4Dot5Parameters: () => clipFSRS4Dot5Parameters,
		forgettingCurve: () => forgetting_curve$1,
		fsrs4Dot5ConfigSchema: () => fsrs4Dot5ConfigSchema,
		migrateFSRS4Dot5Parameters: () => migrateFSRS4Dot5Parameters
	});
	var init_fsrs_4dot5 = __esmMin((() => {
		init_algorithm$2();
		init_constants$1();
		init_model$2();
		init_parameters$2();
	}));

// src/models/fsrs-5/algorithm.ts
	function forgetting_curve(elapsed_days, stability) {
		return roundTo(Math.pow(1 + FSRS5_FACTOR * elapsed_days / stability, -FSRS5_DECAY), 8);
	}
	var FSRS5Algorithm;
	var init_algorithm$1 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_constants$5();
		init_defineProperty();
		FSRS5Algorithm = class {
			constructor(weights, enableShortTerm, bounds) {
				this.weights = weights;
				this.enableShortTerm = enableShortTerm;
				this.bounds = bounds;
				_defineProperty(this, "forgetting_curve", forgetting_curve);
				if (!Array.isArray(weights) || weights.length !== 19) throw new FSRSValidationError(`FSRS5Algorithm requires exactly 19 weights, but received ${weights === null || weights === void 0 ? void 0 : weights.length}`);
			}
			init_stability(g) {
				return clamp(this.weights[g - 1], this.bounds.sMin, this.bounds.sMax);
			}
			init_difficulty(g) {
				const w = this.weights;
				const d = w[4] - Math.exp((g - 1) * w[5]) + 1;
				return clamp(roundTo(d, 8), this.bounds.dMin, this.bounds.dMax);
			}
			next_interval(s, desired_retention) {
				if (!Number.isFinite(desired_retention) || desired_retention <= 0 || desired_retention > 1) throw new FSRSValidationError("Requested retention rate should be in the range (0,1]");
				const intervalModifier = roundTo((Math.pow(desired_retention, 1 / -FSRS5_DECAY) - 1) / FSRS5_FACTOR, 8);
				return Math.max(Math.round(s * intervalModifier), 1);
			}
			/**
			* @see https://github.com/open-spaced-repetition/fsrs4anki/issues/697
			*/
			linear_damping(delta_d, old_d) {
				return roundTo(delta_d * (10 - old_d) / 9, 8);
			}
			next_difficulty(d, g) {
				const delta_d = -this.weights[6] * (g - 3);
				const next_d = d + this.linear_damping(delta_d, d);
				return clamp(this.mean_reversion(this.init_difficulty(Rating.Easy), next_d), this.bounds.dMin, this.bounds.dMax);
			}
			mean_reversion(init, current) {
				const w = this.weights;
				return roundTo(w[7] * init + (1 - w[7]) * current, 8);
			}
			next_recall_stability(d, s, r, g) {
				const w = this.weights;
				const hard_penalty = Rating.Hard === g ? w[15] : 1;
				const easy_bound = Rating.Easy === g ? w[16] : 1;
				return roundTo(clamp(s * (1 + Math.exp(w[8]) * (11 - d) * Math.pow(s, -w[9]) * (Math.exp((1 - r) * w[10]) - 1) * hard_penalty * easy_bound), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_forget_stability(d, s, r) {
				const w = this.weights;
				return roundTo(clamp(w[11] * Math.pow(d, -w[12]) * (Math.pow(s + 1, w[13]) - 1) * Math.exp((1 - r) * w[14]), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_short_term_stability(s, g) {
				const w = this.weights;
				return roundTo(clamp(s * Math.exp(w[17] * (g - 3 + w[18])), this.bounds.sMin, this.bounds.sMax), 8);
			}
			next_state(memory_state, t, g, r) {
				const { difficulty: d, stability: s } = memory_state !== null && memory_state !== void 0 ? memory_state : {
					difficulty: 0,
					stability: 0
				};
				if (t < 0) throw new FSRSValidationError(`Invalid delta_t "${t}"`);
				if (g < 0 || g > 4) throw new FSRSValidationError(`Invalid grade "${g}"`);
				if (g === Rating.Manual) return {
					difficulty: d,
					stability: s
				};
				const grade = g;
				if (d === 0 && s === 0) return {
					difficulty: this.init_difficulty(grade),
					stability: this.init_stability(grade)
				};
				if (d < this.bounds.dMin || s < this.bounds.sMin) throw new FSRSValidationError(`Invalid memory state { difficulty: ${d}, stability: ${s} }`);
				r = typeof r === "number" ? r : this.forgetting_curve(t, s);
				let new_s;
				if (t === 0 && this.enableShortTerm) new_s = this.next_short_term_stability(s, grade);
				else if (g === Rating.Again) {
					const s_after_fail = this.next_forget_stability(d, s, r);
					let [w_17, w_18] = [0, 0];
					if (this.enableShortTerm) {
						w_17 = this.weights[17];
						w_18 = this.weights[18];
					}
					const next_s_min = s / Math.exp(w_17 * w_18);
					new_s = clamp(roundTo(next_s_min, 8), this.bounds.sMin, s_after_fail);
				} else new_s = this.next_recall_stability(d, s, r, grade);
				return {
					difficulty: this.next_difficulty(d, grade),
					stability: new_s
				};
			}
		};
	}));

// src/models/fsrs-5/parameters.ts
	var clipFSRS5Parameters, checkFSRS5Parameters, migrateFSRS5Parameters, fsrs5ConfigSchema;
	var init_parameters$1 = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_schema_utils();
		init_constants$5();
		clipFSRS5Parameters = (parameters) => {
			return FSRS5ParameterBounds().slice(0, parameters.length).map(([min, max], index) => clamp(parameters[index] || 0, min, max));
		};
		checkFSRS5Parameters = (parameters) => {
			const clipped = clipFSRS5Parameters(Array.from(parameters));
			if (!(parameters.length === FSRS5_DEFAULT_WEIGHTS.length && clipped.every((value, index) => value === parameters[index]))) throw new FSRSValidationError("Expected FSRS5 weights within model bounds.");
			return parameters;
		};
		migrateFSRS5Parameters = (parameters) => {
			if (!Array.isArray(parameters) || parameters.length === 0) return [...FSRS5_DEFAULT_WEIGHTS];
			if (parameters.length > 19) return parameters.slice(0, 19);
			switch (parameters.length) {
				case 19: return Array.from(parameters);
				case 17: {
					const weights = Array.from(parameters);
					weights[4] = roundTo(weights[5] * 2 + weights[4], 8);
					weights[5] = roundTo(Math.log(weights[5] * 3 + 1) / 3, 8);
					weights[6] = roundTo(weights[6] + .5, 8);
					return weights.concat([0, 0]);
				}
				default: throw new FSRSValidationError(`Invalid parameters length "${parameters.length}", expected 17 or 19.`);
			}
		};
		fsrs5ConfigSchema = defineSchema((value) => {
			if (isObject$1(value) && isNumberArray(value.weights) && typeof value.enableShortTerm === "boolean") return { value: {
				weights: value.weights,
				enableShortTerm: value.enableShortTerm
			} };
			return { issues: [{ message: "Expected FSRS5 config" }] };
		});
	}));

// src/models/fsrs-5/model.ts
	var createFSRS5Model, FSRS5Model;
	var init_model$1 = __esmMin((() => {
		init_esm();
		init_kit();
		init_algorithm$1();
		init_constants$5();
		init_parameters$1();
		createFSRS5Model = (config) => {
			const bounds = FSRS5_MODEL_BOUNDS;
			const algo = new FSRS5Algorithm(config.weights, config.enableShortTerm, FSRS5_MODEL_BOUNDS);
			const step = ({ memoryState, rating, elapsedDays, retrievability }) => {
				return algo.next_state(memoryState, elapsedDays, rating, retrievability);
			};
			const nextInterval = (memoryState, desiredRetention) => {
				return algo.next_interval(memoryState.stability, desiredRetention);
			};
			const forgettingCurve = (memoryState, elapsedDays) => {
				return algo.forgetting_curve(elapsedDays, memoryState.stability);
			};
			const forward = ({ history, initialState }) => {
				const states = [];
				let memoryState = initialState || null;
				for (const review of history) {
					memoryState = step({
						memoryState,
						rating: review.rating,
						elapsedDays: review.deltaT
					});
					states.push(memoryState);
				}
				return states;
			};
			return {
				config,
				bounds,
				algorithm: algo,
				step,
				nextInterval,
				forgettingCurve,
				forward
			};
		};
		FSRS5Model = defineModel({
			name: "fsrs-5",
			schema: {
				config: fsrs5ConfigSchema,
				memoryState: FSRSMemoryStateSchema
			},
			defaultValue: { memoryState() {
				return {
					stability: 0,
					difficulty: 0
				};
			} },
			create({ config, migrate = true, clip = true, check = true, bypass = false }) {
				if (bypass) return createFSRS5Model(config);
				let weights = migrate ? migrateFSRS5Parameters(config.weights) : config.weights;
				if (clip && Array.isArray(weights)) weights = clipFSRS5Parameters(weights);
				if (check) checkFSRS5Parameters(weights);
				const $config = fsrs5ConfigSchema.parse({
					weights,
					enableShortTerm: config.enableShortTerm
				});
				return createFSRS5Model(Object.freeze($config));
			}
		});
	}));

// src/models/fsrs-5/index.ts
	var fsrs_5_exports = /* @__PURE__ */ __exportAll({
		FSRS5Algorithm: () => FSRS5Algorithm,
		FSRS5Model: () => FSRS5Model,
		FSRS5_DECAY: () => FSRS5_DECAY,
		FSRS5_DEFAULT_WEIGHTS: () => FSRS5_DEFAULT_WEIGHTS,
		FSRS5_FACTOR: () => FSRS5_FACTOR,
		FSRS5_MODEL_BOUNDS: () => FSRS5_MODEL_BOUNDS,
		FSRS5_W17_W18_CEILING: () => 2,
		checkFSRS5Parameters: () => checkFSRS5Parameters,
		clipFSRS5Parameters: () => clipFSRS5Parameters,
		forgettingCurve: () => forgetting_curve,
		fsrs5ConfigSchema: () => fsrs5ConfigSchema,
		migrateFSRS5Parameters: () => migrateFSRS5Parameters
	});
	var init_fsrs_5 = __esmMin((() => {
		init_algorithm$1();
		init_constants$5();
		init_model$1();
		init_parameters$1();
	}));

// src/models/fsrs-7/constants.ts
	var INIT_S_MAX$1, FSRS7_MODEL_BOUNDS, sMin, dMin, dMax, FSRS7ParameterBounds, FSRS7_DEFAULT_WEIGHTS, MIN_T, LOG_MIN_T, DR_MIN, DR_MAX;
	var init_constants = __esmMin((() => {
		INIT_S_MAX$1 = 100;
		FSRS7_MODEL_BOUNDS = Object.freeze({
			sMin: 1e-4,
			sMax: 36500,
			stabilityFastMin: 1e-4,
			stabilityFastMax: 36500,
			dMin: 1,
			dMax: 10
		});
		({sMin, dMin, dMax} = FSRS7_MODEL_BOUNDS);
		FSRS7ParameterBounds = () => [
			[sMin, 100 / 2],
			[sMin, 100],
			[sMin, 100],
			[sMin, 100],
			[dMin, dMax],
			[.001, 4],
			[.1, 4],
			[0, 4],
			[0, 1.2],
			[.3, 3],
			[.01, 1.5],
			[.1, 1],
			[0, 3.5],
			[0, 1],
			[1, 7],
			[0, 4],
			[0, 2],
			[.5, 6],
			[.001, 1.5],
			[.001, 1],
			[0, 5],
			[0, 1],
			[1, 7],
			[.01, .25],
			[.01, .95],
			[.2, .85],
			[.5, .99],
			[.01, 1],
			[.1, 1],
			[0, .9],
			[.1, 1.1],
			[0, 1],
			[0, .6],
			[0, .6]
		];
		FSRS7_DEFAULT_WEIGHTS = Object.freeze([
			.1104,
			2.2395,
			3.9221,
			11.7841,
			6.1686,
			.6457,
			3.6807,
			1.9795,
			0,
			1.3826,
			.7024,
			.5999,
			.8146,
			.6398,
			1,
			1.3207,
			.6707,
			3.8668,
			.4416,
			.0934,
			1.8631,
			.6162,
			1.0869,
			.1567,
			.0801,
			.2421,
			.9464,
			.1433,
			.7145,
			0,
			.5667,
			.3734,
			.5333,
			.3048
		]);
		MIN_T = 1 / 86400;
		LOG_MIN_T = Math.log(MIN_T);
		DR_MIN = 1e-4;
		DR_MAX = .9999;
	}));

// src/models/fsrs-7/algorithm.ts
	function prepare_fast(w, s) {
		const decay = -clamp(w[23] * Math.pow(s, w[33] - .3), .01, .95);
		return {
			decay,
			scale: (Math.exp(Math.min(Math.log(w[25]) / decay, 60)) - 1) / s
		};
	}
	function fast_component(t, params) {
		const days = Math.max(t, 0);
		const { decay, scale } = params;
		const base = 1 + scale * days;
		return {
			recall: Math.pow(base, decay),
			derivative: decay * Math.pow(base, decay - 1) * scale
		};
	}
	/** Clamp the state and prepare time-independent values once per curve or interval solve. */
	function prepare_curve(w, state, bounds) {
		const { sMin, sMax, stabilityFastMin, stabilityFastMax, dMin, dMax } = bounds;
		const s = clamp(state.stability, sMin, sMax);
		const sFast = clamp(state.stabilityFast, stabilityFastMin, stabilityFastMax);
		const d = clamp(state.difficulty, dMin, dMax);
		const fast = prepare_fast(w, sFast);
		const decay = -clamp(w[24], .01, .95);
		const scale = (Math.pow(w[26], 1 / decay) - 1) * Math.exp((d - 5) * (w[32] - .3)) / s;
		const weight1 = w[27] * Math.pow(sFast, -w[29]);
		const weight2 = w[28] * Math.pow(s, w[30]) * Math.exp((d - 5) * (w[31] - .5));
		return {
			fast,
			decay,
			scale,
			weight1,
			weight2,
			total: weight1 + weight2
		};
	}
	function compute_curve(t, params) {
		const { decay, scale, weight1, weight2, total } = params;
		const days = Math.max(t, 0);
		const fast = fast_component(days, params.fast);
		const base = 1 + scale * days;
		const slow = Math.pow(base, decay);
		const derivative = decay * Math.pow(base, decay - 1) * scale;
		return {
			retrievability: (weight1 * fast.recall + weight2 * slow) / total * .99998 + 1e-5,
			derivative: (weight1 * fast.derivative + weight2 * derivative) / total * .99998,
			fast: fast.recall,
			slow,
			fastWeight: weight1,
			slowWeight: weight2,
			total
		};
	}
	/**
	* Evaluate the FSRS-7 dual-trace curve using the standard model bounds.
	* Does not validate weights; callers must supply valid FSRS-7 weights.
	*/
	function curve(weights, elapsedDays, state) {
		return compute_curve(elapsedDays, prepare_curve(weights, state, FSRS7_MODEL_BOUNDS));
	}
	var FSRS7Algorithm;
	var init_algorithm = __esmMin((() => {
		init_esm();
		init_error();
		init_help();
		init_constants();
		init_defineProperty();
		FSRS7Algorithm = class {
			constructor(weights, bounds) {
				this.weights = weights;
				this.bounds = bounds;
				_defineProperty(this, "logSMax", void 0);
				if (!Array.isArray(weights) || weights.length !== 34 || !weights.every(Number.isFinite)) throw new FSRSValidationError("FSRS7Algorithm requires exactly 34 finite weights");
				this.logSMax = Math.log(bounds.sMax);
			}
			init_stability(grade) {
				return clamp(this.weights[grade - 1], this.bounds.sMin, this.bounds.sMax);
			}
			init_difficulty(grade) {
				const w = this.weights;
				return w[4] - Math.exp(w[5] * (grade - 1)) + 1;
			}
			/**
			* Retrievability and its elapsed-day derivative, plus the raw trace recalls
			* and the unnormalised weights mixing them.
			*/
			curve(t, state) {
				return compute_curve(t, prepare_curve(this.weights, state, this.bounds));
			}
			/** Raw fractional days for retention in (0,1); rates >= 0.9999 yield zero. */
			next_interval(state, desiredRetention) {
				const { sMin, sMax, stabilityFastMin, stabilityFastMax } = this.bounds;
				if (!Number.isFinite(desiredRetention) || desiredRetention <= 0 || desiredRetention >= 1) throw new FSRSValidationError("Desired retention rate should be in the range (0,1)");
				const target = clamp(desiredRetention, DR_MIN, DR_MAX);
				if (target >= .9999) return 0;
				const s = clamp(state.stability, sMin, sMax);
				const sFast = clamp(state.stabilityFast, stabilityFastMin, stabilityFastMax);
				const maxStability = Math.max(s, sFast);
				const params = prepare_curve(this.weights, state, this.bounds);
				let logT = Math.log(maxStability);
				for (let i = 0; i < 7; i++) {
					logT = clamp(logT, LOG_MIN_T, this.logSMax);
					const t = clamp(Math.exp(logT), MIN_T, sMax);
					const { retrievability, derivative } = compute_curve(t, params);
					logT -= clamp((retrievability - target) / Math.min(derivative * t, -1e-12), -4, 4);
					if (!Number.isFinite(logT)) break;
				}
				const interval = clamp(Math.exp(logT), 0, sMax);
				if (Math.abs(compute_curve(interval, params).retrievability - target) <= .001) return interval;
				let low = 0;
				let high = Math.min(Math.max(maxStability, 1), sMax);
				while (compute_curve(high, params).retrievability > target && high < sMax) high = Math.min(high * 2, sMax);
				for (let i = 0; i < 50; i++) {
					const mid = (low + high) / 2;
					if (compute_curve(mid, params).retrievability > target) low = mid;
					else high = mid;
				}
				return (low + high) / 2;
			}
			next_stability(s, d, r, grade, start) {
				const w = this.weights;
				const fail = w[start + 3] * (Math.pow(s + 1, w[start + 4]) - 1) * Math.exp((1 - r) * w[start + 5]);
				const pls = Math.min(s, fail);
				if (grade === Rating.Again) return pls;
				const hardPenalty = grade === Rating.Hard ? w[start + 6] : 1;
				const easyBonus = grade === Rating.Easy ? w[start + 7] : 1;
				const increase = Math.exp(w[start] - 1.5) * (11 - d) * Math.pow(s, -w[start + 1]) * (Math.exp((1 - r) * w[start + 2]) - 1) * hardPenalty * easyBonus + 1;
				return Math.max(pls, s * increase);
			}
			next_state(memoryState, elapsedDays, rating, retrievability) {
				const { sMin, sMax, stabilityFastMin, stabilityFastMax, dMin, dMax } = this.bounds;
				if (!Number.isSafeInteger(rating) || rating < Rating.Manual || rating > Rating.Easy) throw new FSRSValidationError(`Invalid grade "${rating}"`);
				const state = memoryState === null ? {
					stability: 0,
					stabilityFast: 0,
					difficulty: 0
				} : memoryState;
				if (rating === Rating.Manual) return {
					stability: state.stability,
					stabilityFast: state.stabilityFast,
					difficulty: state.difficulty
				};
				const grade = rating;
				if (state.stability === 0 && state.stabilityFast === 0 && state.difficulty === 0) {
					const stability = this.init_stability(grade);
					return {
						stability: clamp(roundTo(stability, 8), sMin, sMax),
						stabilityFast: clamp(roundTo(stability * .8, 8), stabilityFastMin, stabilityFastMax),
						difficulty: clamp(roundTo(this.init_difficulty(grade), 8), dMin, dMax)
					};
				}
				if (state.stability <= 0 || state.stabilityFast <= 0) throw new FSRSValidationError("Invalid FSRS7 memory state: both stabilities must be positive");
				if (retrievability !== void 0 && (!Number.isFinite(retrievability) || retrievability <= 0 || retrievability >= 1)) throw new FSRSValidationError("Retrievability should be in the range (0,1)");
				const s = clamp(state.stability, sMin, sMax);
				const sFast = clamp(state.stabilityFast, stabilityFastMin, stabilityFastMax);
				const d = clamp(state.difficulty, dMin, dMax);
				const r = retrievability !== null && retrievability !== void 0 ? retrievability : compute_curve(elapsedDays, prepare_curve(this.weights, state, this.bounds)).retrievability;
				const stability = this.next_stability(s, d, r, grade, 7);
				let stabilityFast = this.next_stability(sFast, d, fast_component(elapsedDays, prepare_fast(this.weights, sFast)).recall, grade, 15);
				if (grade === Rating.Again) stabilityFast = Math.min(stabilityFast, stability * .8);
				let deltaD = -this.weights[6] * (grade - 3);
				if (grade === Rating.Again) deltaD *= r + .1;
				const difficulty = .01 * this.init_difficulty(Rating.Easy) + .99 * (d + (10 - d) * deltaD / 9);
				return {
					stability: clamp(roundTo(stability, 8), sMin, sMax),
					stabilityFast: clamp(roundTo(stabilityFast, 8), stabilityFastMin, stabilityFastMax),
					difficulty: clamp(roundTo(difficulty, 8), dMin, dMax)
				};
			}
		};
	}));

// src/models/fsrs-7/parameters.ts
/** FSRS-7's fast trace is intrinsic; clipping is independent of learning steps. */
	function clipFSRS7Parameters(parameters) {
		const clipped = Array.from(parameters);
		if (clipped.length < FSRS7_DEFAULT_WEIGHTS.length) return clipped;
		for (const [index, [min, max]] of FSRS7ParameterBounds().entries()) {
			const low = index > 0 && index < 4 ? Math.max(min, clipped[index - 1]) : index === 26 ? Math.max(min, clipped[25]) : min;
			clipped[index] = clamp(Number.isFinite(clipped[index]) ? clipped[index] : low, low, max);
		}
		return clipped;
	}
	function checkFSRS7Parameters(parameters) {
		if (parameters.length !== FSRS7_DEFAULT_WEIGHTS.length || !clipFSRS7Parameters(parameters).every((value, index) => value === parameters[index])) throw new FSRSValidationError("Expected FSRS7 weights within model bounds.");
		return parameters;
	}
	/** Previous FSRS parameter layouts cannot be converted into the dual-trace model. */
	function migrateFSRS7Parameters(parameters) {
		if (!parameters || parameters.length === 0) return [...FSRS7_DEFAULT_WEIGHTS];
		if (parameters.length !== FSRS7_DEFAULT_WEIGHTS.length) throw new FSRSValidationError(`Invalid parameters length "${parameters.length}", expected 34. FSRS-7 requires its own weights; replay review history to migrate memory states.`);
		return Array.from(parameters);
	}
	var init_parameters = __esmMin((() => {
		init_error();
		init_help();
		init_constants();
	}));

// src/models/fsrs-7/schema.ts
	var decaySchema, fsrs7ConfigSchema, FSRS7MemoryStateSchema;
	var init_schema = __esmMin((() => {
		init_esm();
		init_schema_utils();
		init_constants();
		decaySchema = defineSchema((value) => {
			if (isFiniteNumber(value) && value >= .01 && value <= .95) return { value };
			return { issues: [{ message: "Expected finite decay in the range [0.01, 0.95]" }] };
		});
		fsrs7ConfigSchema = defineSchema((value) => {
			if (isObject$1(value) && isNumberArray(value.weights) && value.weights.length === FSRS7_DEFAULT_WEIGHTS.length) return { value: { weights: value.weights } };
			return { issues: [{ message: `Expected FSRS7 config with exactly ${FSRS7_DEFAULT_WEIGHTS.length} finite weights` }] };
		});
		FSRS7MemoryStateSchema = defineSchema((value) => {
			if (isObject$1(value) && isFiniteNumber(value.stability) && isFiniteNumber(value.stabilityFast) && isFiniteNumber(value.difficulty)) return { value: {
				stability: value.stability,
				stabilityFast: value.stabilityFast,
				difficulty: value.difficulty
			} };
			return { issues: [{ message: "Expected FSRS7 memory state with finite stability, stabilityFast and difficulty" }] };
		});
	}));

// src/models/fsrs-7/model.ts
	function createFSRS7Model(config) {
		const bounds = FSRS7_MODEL_BOUNDS;
		const algorithm = new FSRS7Algorithm(config.weights, bounds);
		return {
			config,
			bounds,
			algorithm,
			step: ({ memoryState, elapsedDays, rating, retrievability }) => algorithm.next_state(memoryState, elapsedDays, rating, retrievability),
			nextInterval: (state, desiredRetention) => algorithm.next_interval(state, desiredRetention),
			forgettingCurve: (state, elapsedDays) => algorithm.curve(elapsedDays, state).retrievability,
			forward({ history, initialState }) {
				const states = [];
				let state = initialState !== null && initialState !== void 0 ? initialState : null;
				for (const { rating, deltaT } of history) {
					state = algorithm.next_state(state, deltaT, rating);
					states.push(state);
				}
				return states;
			}
		};
	}
	var FSRS7Model;
	var init_model = __esmMin((() => {
		init_esm();
		init_algorithm();
		init_constants();
		init_parameters();
		init_schema();
		FSRS7Model = defineModel({
			name: "fsrs-7",
			schema: {
				config: fsrs7ConfigSchema,
				memoryState: FSRS7MemoryStateSchema
			},
			defaultValue: { memoryState() {
				return {
					stability: 0,
					stabilityFast: 0,
					difficulty: 0
				};
			} },
			create({ config, migrate = true, clip = true, check = true, bypass = false }) {
				if (bypass) return createFSRS7Model(config);
				let weights = migrate ? migrateFSRS7Parameters(config.weights) : config.weights;
				if (clip && Array.isArray(weights)) weights = clipFSRS7Parameters(weights);
				if (check) checkFSRS7Parameters(weights);
				return createFSRS7Model(Object.freeze(fsrs7ConfigSchema.parse({ weights })));
			}
		});
	}));

// src/models/fsrs-7/index.ts
	var fsrs_7_exports = /* @__PURE__ */ __exportAll({
		FSRS7Algorithm: () => FSRS7Algorithm,
		FSRS7MemoryStateSchema: () => FSRS7MemoryStateSchema,
		FSRS7Model: () => FSRS7Model,
		FSRS7ParameterBounds: () => FSRS7ParameterBounds,
		FSRS7_DEFAULT_WEIGHTS: () => FSRS7_DEFAULT_WEIGHTS,
		FSRS7_MODEL_BOUNDS: () => FSRS7_MODEL_BOUNDS,
		checkFSRS7Parameters: () => checkFSRS7Parameters,
		clipFSRS7Parameters: () => clipFSRS7Parameters,
		curve: () => curve,
		decaySchema: () => decaySchema,
		fsrs7ConfigSchema: () => fsrs7ConfigSchema,
		migrateFSRS7Parameters: () => migrateFSRS7Parameters
	});
	var init_fsrs_7 = __esmMin((() => {
		init_algorithm();
		init_constants();
		init_model();
		init_parameters();
		init_schema();
	}));

// src/scheduler/preset.ts
	init_esm();
	init_error();
	const defaultSchedulerMiddlewares = [
		schedulerDesiredRetentionMiddleware,
		schedulerFuzzingMiddleware,
		schedulerStatsMiddleware,
		schedulerScheduledDaysMiddleware,
		schedulerLearningStepsMiddleware,
		schedulerMaximumIntervalMiddleware,
		schedulerMonotonicIntervalMiddleware
	];
	function createRuntimeDefaultSchedulerDefinition(model) {
		return defineScheduler({
			model,
			chrono: dateChrono
		}).use(...defaultSchedulerMiddlewares);
	}
	const schedulerPresetLoaders = {
		"FSRS-3": async () => {
			const { FSRS3Model, migrateFSRS3Parameters } = await Promise.resolve().then(() => (init_fsrs_3(), fsrs_3_exports));
			return {
				model: FSRS3Model,
				migrateParameters: migrateFSRS3Parameters
			};
		},
		"FSRS-4": async () => {
			const { FSRS4Model, migrateFSRS4Parameters } = await Promise.resolve().then(() => (init_fsrs_4(), fsrs_4_exports));
			return {
				model: FSRS4Model,
				migrateParameters: migrateFSRS4Parameters
			};
		},
		"FSRS-4.5": async () => {
			const { FSRS4Dot5Model, migrateFSRS4Dot5Parameters } = await Promise.resolve().then(() => (init_fsrs_4dot5(), fsrs_4dot5_exports));
			return {
				model: FSRS4Dot5Model,
				migrateParameters: migrateFSRS4Dot5Parameters
			};
		},
		"FSRS-5": async () => {
			const { FSRS5Model, migrateFSRS5Parameters } = await Promise.resolve().then(() => (init_fsrs_5(), fsrs_5_exports));
			return {
				model: FSRS5Model,
				migrateParameters: migrateFSRS5Parameters
			};
		},
		"FSRS-6": async () => {
			const { FSRS6Model, migrateFSRS6Parameters } = await Promise.resolve().then(() => (init_fsrs_6(), fsrs_6_exports));
			return {
				model: FSRS6Model,
				migrateParameters: migrateFSRS6Parameters
			};
		},
		"FSRS-7": async () => {
			const { FSRS7Model, migrateFSRS7Parameters } = await Promise.resolve().then(() => (init_fsrs_7(), fsrs_7_exports));
			return {
				model: FSRS7Model,
				migrateParameters: migrateFSRS7Parameters
			};
		}
	};
	const schedulerPresetCache = /* @__PURE__ */ new Map();
	async function getSchedulerPreset(version) {
		const resolvedVersion = version !== null && version !== void 0 ? version : "FSRS-7";
		if (!Object.hasOwn(schedulerPresetLoaders, resolvedVersion)) throw new FSRSValidationError(`Unsupported FSRS version "${version}"`);
		let preset = schedulerPresetCache.get(resolvedVersion);
		if (!preset) {
			preset = schedulerPresetLoaders[resolvedVersion]().then(({ model, migrateParameters }) => ({
				definition: createRuntimeDefaultSchedulerDefinition(model),
				migrateParameters
			}));
			schedulerPresetCache.set(resolvedVersion, preset);
		}
		return preset;
	}

// src/scheduler/default-scheduler.ts
	async function DefaultScheduler(options = {}) {
		var _options$version;
		const version = (_options$version = options.version) !== null && _options$version !== void 0 ? _options$version : "FSRS-7";
		const isFSRS7 = version === "FSRS-7";
		const preset = await getSchedulerPreset(version);
		const { weights, enableShortTerm = true, desiredRetention = .9, learningSteps = defaultLearningSteps, relearningSteps = defaultRelearningSteps, allowModelOverride = isFSRS7, enableFuzz = false, maximumInterval = DEFAULT_MAXIMUM_INTERVAL } = options;
		const migratedWeights = preset.migrateParameters(weights ? Array.from(weights) : void 0, relearningSteps.length, enableShortTerm);
		return preset.definition.create({ config: {
			fractionalDays: isFSRS7,
			weights: migratedWeights,
			enableShortTerm,
			numRelearningSteps: relearningSteps.length,
			desiredRetention,
			learningSteps: Array.from(learningSteps),
			relearningSteps: Array.from(relearningSteps),
			graduatingInterval: options.graduatingInterval,
			allowModelOverride,
			enableFuzz,
			maximumInterval,
			clearStatsOnForget: options.clearStatsOnForget
		} });
	}

// src/index.ts
	init_esm();
	init_help();
	init_schema$1();
	init_schema_DqIdTp8W();
	init_define_chrono_C3QDeBIF();
	init_state_NPwq38gs();
	init_middleware_DRu8gnqy();
	/* @__PURE__ */ init_model$6();
	init_scheduler_B7ow3Zw2();
	/* @__PURE__ */ init_help();
	init_constants$5();
	init_constants$4();

exports.AbstractScheduler = AbstractScheduler;
exports.CLAMP_PARAMETERS = CLAMP_PARAMETERS;
exports.COST_ADR_DEFAULT_GOAL_COST_WEIGHT = COST_ADR_DEFAULT_GOAL_COST_WEIGHT;
exports.COST_ADR_DEFAULT_POLICY = COST_ADR_DEFAULT_POLICY;
exports.ConvertStepUnitToMinutes = ConvertStepUnitToMinutes;
exports.DEFAULT_LEECH_THRESHOLD = DEFAULT_LEECH_THRESHOLD;
exports.DEFAULT_MAXIMUM_INTERVAL = DEFAULT_MAXIMUM_INTERVAL;
exports.DefaultScheduler = DefaultScheduler;
exports.FSRS = FSRS;
exports.FSRS5_DEFAULT_DECAY = FSRS5_DECAY;
exports.FSRS6_DEFAULT_DECAY = FSRS6_DECAY;
exports.FSRSMemoryStateSchema = FSRSMemoryStateSchema;
exports.FSRSVersion = FSRSVersion;
exports.FUZZ_RANGES = FUZZ_RANGES;
exports.Grades = Grades;
exports.INIT_S_MAX = INIT_S_MAX;
exports.Rating = Rating;
exports.S_MAX = S_MAX;
exports.S_MIN = S_MIN;
exports.State = State;
exports.StrategyMode = StrategyMode;
exports.TypeConvert = TypeConvert;
exports.W17_W18_Ceiling = W17_W18_Ceiling;
exports.calculateLearningSteps = calculateLearningSteps;
exports.calculateScheduleDay = calculateScheduleDay;
exports.calculateScheduleDays = calculateScheduleDays;
exports.checkParameters = checkParameters;
exports.clamp = clamp;
exports.costAdrConfigSchema = costAdrConfigSchema;
exports.costAdrPolicySchema = costAdrPolicySchema;
exports.createEmptyCard = createEmptyCard;
exports.createSchedulerFuzzingMiddleware = createSchedulerFuzzingMiddleware;
exports.dateChrono = dateChrono;
exports.dateDiffInDays = dateDiffInDays;
exports.date_diff = date_diff;
exports.date_scheduler = date_scheduler;
exports.defaultGraduatingInterval = defaultGraduatingInterval;
exports.defaultLearningSteps = defaultLearningSteps;
exports.defaultRelearningSteps = defaultRelearningSteps;
exports.default_enable_fuzz = default_enable_fuzz;
exports.default_enable_short_term = default_enable_short_term;
exports.default_maximum_interval = default_maximum_interval;
exports.default_request_retention = default_request_retention;
exports.default_w = default_w;
exports.defineChrono = defineChrono;
exports.defineMiddleware = defineMiddleware;
exports.defineModel = defineModel;
exports.defineScheduler = defineScheduler;
exports.desiredRetentionConfigSchema = desiredRetentionConfigSchema;
exports.desiredRetentionSchema = desiredRetentionSchema;
exports.elapsedDaysSchema = elapsedDaysSchema;
exports.fnv1aMulberry32Rng = fnv1aMulberry32Rng;
exports.formatDate = formatDate;
exports.fsrs = fsrs;
exports.fuzzingCardFieldsSchema = fuzzingCardFieldsSchema;
exports.fuzzingCardInitInputSchema = fuzzingCardInitInputSchema;
exports.fuzzingConfigSchema = fuzzingConfigSchema;
exports.fuzzingRevlogFieldsSchema = fuzzingRevlogFieldsSchema;
exports.generatorParameters = generatorParameters;
exports.getFuzzRange = getFuzzRange;
exports.get_fuzz_range = get_fuzz_range;
exports.gradeSchema = gradeSchema;
exports.learningStepFieldsSchema = learningStepFieldsSchema;
exports.learningStepsConfigSchema = learningStepsConfigSchema;
exports.leechCardFieldsSchema = leechCardFieldsSchema;
exports.leechConfigSchema = leechConfigSchema;
exports.monotonicIntervalConfigSchema = monotonicIntervalConfigSchema;
exports.numericChrono = numericChrono;
exports.ratingSchema = ratingSchema;
exports.roundTo = roundTo;
exports.scheduledDaysFieldsSchema = scheduledDaysFieldsSchema;
exports.scheduledDaysSchema = scheduledDaysSchema;
exports.schedulerCostAdrMiddleware = schedulerCostAdrMiddleware;
exports.schedulerDesiredRetentionMiddleware = schedulerDesiredRetentionMiddleware;
exports.schedulerFuzzingMiddleware = schedulerFuzzingMiddleware;
exports.schedulerLearningStepsMiddleware = schedulerLearningStepsMiddleware;
exports.schedulerLeechMiddleware = schedulerLeechMiddleware;
exports.schedulerMaximumIntervalMiddleware = schedulerMaximumIntervalMiddleware;
exports.schedulerMonotonicIntervalMiddleware = schedulerMonotonicIntervalMiddleware;
exports.schedulerScheduledDaysMiddleware = schedulerScheduledDaysMiddleware;
exports.schedulerStatsMiddleware = schedulerStatsMiddleware;
exports.show_diff_message = show_diff_message;
exports.stateSchema = stateSchema;
exports.statsConfigSchema = statsConfigSchema;
exports.statsFieldsSchema = statsFieldsSchema;
exports.temporalInstantChrono = temporalInstantChrono;
exports.withFuzzing = withFuzzing;
});
;/* @license
Papa Parse
v5.7.2
https://github.com/mholt/PapaParse
License: MIT
*/
((e,t)=>{"function"==typeof define&&define.amd?define([],t):"object"==typeof module&&"undefined"!=typeof exports?module.exports=t():e.Papa=t()})(this,function r(){var n="undefined"!=typeof self?self:"undefined"!=typeof window?window:void 0!==n?n:{};var s=!n.document&&!!n.postMessage,a=n.IS_PAPA_WORKER||!1,o={},h=0,w={};function q(e){return 65279===e.charCodeAt(0)?e.slice(1):e}function u(e){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(e){var t=E(e);t.chunkSize=parseInt(t.chunkSize),e.step||e.chunk||(t.chunkSize=null);this._handle=new i(t),(this._handle.streamer=this)._config=t}.call(this,e),this.parseChunk=function(t,e){var i=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<i){let e=this._config.newline;e||(r=this._config.quoteChar||'"',e=this._handle.guessLineEndings(t,r)),t=[...t.split(e).slice(i)].join(e)}this.isFirstChunk&&U(this._config.beforeFirstChunk)&&void 0!==(r=this._config.beforeFirstChunk(t))&&(t=r),this.isFirstChunk=!1,this._halted=!1;var i=this._partialLine+t,r=(this._partialLine="",this._handle.parse(i,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){t=r.meta.cursor,i=(this._finished||(this._partialLine=i.substring(t-this._baseIndex),this._baseIndex=t),r&&r.data&&(this._rowCount+=r.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview);if(a)n.postMessage({results:r,workerId:w.WORKER_ID,finished:i});else if(U(this._config.chunk)&&!e){if(this._config.chunk(r,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=r=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(r.data),this._completeResults.errors=this._completeResults.errors.concat(r.errors),this._completeResults.meta=r.meta),this._completed||!i||!U(this._config.complete)||r&&r.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),i||r&&r.meta.paused||this._nextChunk(),r}this._halted=!0},this._sendError=function(e){U(this._config.error)?this._config.error(e):a&&this._config.error&&n.postMessage({workerId:w.WORKER_ID,error:e,finished:!1})}}function d(e){var r;(e=e||{}).chunkSize||(e.chunkSize=w.RemoteChunkSize),u.call(this,e),this._nextChunk=s?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(e){this._input=e,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(r=new XMLHttpRequest,this._config.withCredentials&&(r.withCredentials=this._config.withCredentials),s||(r.onload=m(this._chunkLoaded,this),r.onerror=m(this._chunkError,this)),r.ontimeout=m(this._chunkTimeout,this),r.open(this._config.downloadRequestBody?"POST":"GET",this._input,!s),this._config.downloadTimeout&&!s&&(r.timeout=this._config.downloadTimeout),this._config.downloadRequestHeaders){var e,t=this._config.downloadRequestHeaders;for(e in t)r.setRequestHeader(e,t[e])}var i;this._config.chunkSize&&(i=this._start+this._config.chunkSize-1,r.setRequestHeader("Range","bytes="+this._start+"-"+i));try{r.send(this._config.downloadRequestBody)}catch(e){this._chunkError(e.message)}s&&0===r.status&&this._chunkError()}},this._chunkLoaded=function(){4===r.readyState&&(r.status<200||400<=r.status?this._chunkError():(this._start+=this._config.chunkSize||r.responseText.length,this._finished=!this._config.chunkSize||this._start>=(e=>null!==(e=e.getResponseHeader("Content-Range"))?parseInt(e.substring(e.lastIndexOf("/")+1)):-1)(r),this.parseChunk(r.responseText)))},this._chunkError=function(e){e=r.statusText||e;this._sendError(new Error(e))},this._chunkTimeout=function(){this._chunkError("Request timed out after "+this._config.downloadTimeout+"ms")}}function l(e){(e=e||{}).chunkSize||(e.chunkSize=w.LocalChunkSize),u.call(this,e);var i,r,n="undefined"!=typeof FileReader;this.stream=function(e){this._input=e,r=e.slice||e.webkitSlice||e.mozSlice,n?((i=new FileReader).onload=m(this._chunkLoaded,this),i.onerror=m(this._chunkError,this)):i=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var e=this._input,t=(this._config.chunkSize&&(t=Math.min(this._start+this._config.chunkSize,this._input.size),e=r.call(e,this._start,t)),i.readAsText(e,this._config.encoding));n||this._chunkLoaded({target:{result:t}})},this._chunkLoaded=function(e){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(e.target.result)},this._chunkError=function(){this._sendError(i.error)}}function f(e){var i;u.call(this,e=e||{}),this.stream=function(e){return i=e,this._nextChunk()},this._nextChunk=function(){var e,t;if(!this._finished)return e=this._config.chunkSize,i=e?(t=i.substring(0,e),i.substring(e)):(t=i,""),this._finished=!i,this.parseChunk(t)}}function c(e){u.call(this,e=e||{});var t=[],i=!0,r=!1;this.pause=function(){u.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){u.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(e){this._input=e,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){r&&1===t.length&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),t.length?this.parseChunk(t.shift()):i=!0},this._streamData=m(function(e){try{t.push("string"==typeof e?e:e.toString(this._config.encoding)),i&&(i=!1,this._checkIsFinished(),this.parseChunk(t.shift()))}catch(e){this._streamError(e)}},this),this._streamError=m(function(e){this._streamCleanUp(),this._sendError(e)},this),this._streamEnd=m(function(){this._streamCleanUp(),r=!0,this._streamData("")},this),this._streamCleanUp=m(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function i(m){var n,s,a,t,o=Math.pow(2,53),h=-o,u=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,d=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,i=this,r=0,l=0,f=!1,e=!1,c=[],p={data:[],errors:[],meta:{}};function y(e){return"greedy"===m.skipEmptyLines?""===e.join("").trim():1===e.length&&0===e[0].length}function _(){if(p&&a&&(k("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+w.DefaultDelimiter+"'"),a=!1),m.skipEmptyLines&&(p.data=p.data.filter(function(e){return!y(e)})),g()){if(p)if(Array.isArray(p.data[0])){for(var e=0;g()&&e<p.data.length;e++)p.data[e].forEach(t);p.data.splice(0,1)}else p.data.forEach(t);function t(e){c.push(e)}}function i(e,t){for(var i=m.header?{}:[],r=0;r<e.length;r++){var n=r,s=e[r],s=((e,t)=>(e=>(m.dynamicTypingFunction&&void 0===m.dynamicTyping[e]&&(m.dynamicTyping[e]=m.dynamicTypingFunction(e)),!0===(m.dynamicTyping[e]||m.dynamicTyping)))(e)?"true"===t||"TRUE"===t||"false"!==t&&"FALSE"!==t&&((e=>{if(u.test(e)){e=parseFloat(e);if(h<e&&e<o)return 1}})(t)?parseFloat(t):d.test(t)?new Date(t):""===t?null:t):t)(n=m.header?r>=c.length?"__parsed_extra":c[r]:n,s=m.transform?m.transform(s,n):s);"__parsed_extra"===n?(i[n]=i[n]||[],i[n].push(s)):i[n]=s}return m.header&&(r>c.length?k("FieldMismatch","TooManyFields","Too many fields: expected "+c.length+" fields but parsed "+r,l+t):r<c.length&&k("FieldMismatch","TooFewFields","Too few fields: expected "+c.length+" fields but parsed "+r,l+t)),i}var r;p&&(m.header||m.dynamicTyping||m.transform)&&(r=1,!p.data.length||Array.isArray(p.data[0])?(p.data=p.data.map(i),r=p.data.length):p.data=i(p.data,0),m.header&&p.meta&&(p.meta.fields=c),l+=r)}function g(){return m.header&&0===c.length}function k(e,t,i,r){e={type:e,code:t,message:i};void 0!==r&&(e.row=r),p.errors.push(e)}U(m.step)&&(t=m.step,m.step=function(e){p=e,g()?_():(_(),0!==p.data.length&&(r+=e.data.length,m.preview&&r>m.preview?s.abort():(p.data=p.data[0],t(p,i))))}),this.parse=function(e,t,i){var r=m.quoteChar||'"',r=(m.newline||(m.newline=this.guessLineEndings(e,r)),a=!1,m.delimiter?U(m.delimiter)&&(m.delimiter=m.delimiter(e),p.meta.delimiter=m.delimiter):((r=((e,t,i,r,n)=>{var s,a,o,h;n=n||[",","\t","|",";",w.RECORD_SEP,w.UNIT_SEP];for(var u=0;u<n.length;u++){for(var d,l=n[u],f=0,c=0,p=0,_=(o=void 0,new b({comments:r,delimiter:l,newline:t,preview:10}).parse(e)),g=0;g<_.data.length;g++)i&&y(_.data[g])?p++:(d=_.data[g].length,c+=d,void 0===o?o=d:0<d&&(f+=Math.abs(d-o),o=d));0<_.data.length&&(c/=_.data.length-p),1.99<c&&(void 0===a||f<a||f===a&&h<c)&&(a=f,s=l,h=c)}return{successful:!!(m.delimiter=s),bestDelimiter:s}})(e,m.newline,m.skipEmptyLines,m.comments,m.delimitersToGuess)).successful?m.delimiter=r.bestDelimiter:(a=!0,m.delimiter=w.DefaultDelimiter),p.meta.delimiter=m.delimiter),E(m));return r.header=g(),m.preview&&m.header&&r.preview++,n=e,s=new b(r),p=s.parse(n,t,i),_(),f?{meta:{paused:!0}}:p||{meta:{paused:!1}}},this.paused=function(){return f},this.pause=function(){f=!0,s.abort(),n=U(m.chunk)?"":n.substring(s.getCharIndex())},this.resume=function(){i.streamer._halted?(f=!1,i.streamer.parseChunk(n,!0)):setTimeout(i.resume,3)},this.aborted=function(){return e},this.abort=function(){e=!0,s.abort(),p.meta.aborted=!0,U(m.complete)&&m.complete(p),n=""},this.guessLineEndings=function(e,t){e=e.substring(0,1048576);var t=new RegExp(P(t)+"([^]*?)"+P(t),"gm"),i=(e=e.replace(t,"")).split("\r"),t=e.split("\n"),e=1<t.length&&t[0].length<i[0].length;if(1===i.length||e)return"\n";for(var r=0,n=0;n<i.length;n++)"\n"===i[n][0]&&r++;return r>=i.length/2?"\r\n":"\r"}}function P(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function b(C){var S=(C=C||{}).delimiter,O=C.newline,x=C.comments,T=C.step,I=C.preview,A=C.fastMode,D=null,L=!1,F=null==C.quoteChar?'"':C.quoteChar,z=F;if(void 0!==C.escapeChar&&(z=C.escapeChar),("string"!=typeof S||""===S||-1<w.BAD_DELIMITERS.indexOf(S))&&(S=","),x===S)throw new Error("Comment character same as delimiter");!0===x?x="#":("string"!=typeof x||-1<w.BAD_DELIMITERS.indexOf(x))&&(x=!1),"\n"!==O&&"\r"!==O&&"\r\n"!==O&&(O="\n");var M=0,j=!1;this.parse=function(i,t,r){if("string"!=typeof i)throw new Error("Input must be a string");var n=i.length,e=S.length,s=O.length,a=x.length,o=U(T),h=[],u=[],d=[],l=M=0;if(!i)return v();if(A||!1!==A&&-1===i.indexOf(F)){for(var f=i.split(O),c=0;c<f.length;c++){if(d=f[c],M+=d.length,c!==f.length-1)M+=O.length;else if(r)return v();if(!x||d.substring(0,a)!==x){if(o){if(h=[],k(d.split(S)),R(),j)return v()}else k(d.split(S));if(I&&I<=c)return h=h.slice(0,I),v(!0)}}return v()}for(var p=i.indexOf(S,M),_=i.indexOf(O,M),g=new RegExp(P(z)+P(F),"g"),m=i.indexOf(F,M);;)if(i[M]===F)for(m=M,M++;;){if(-1===(m=i.indexOf(F,m+1)))return r||u.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:h.length,index:M}),b();if(m===n-1)return b(i.substring(M,m).replace(g,F));if(F===z&&i[m+1]===z)m++;else if(F===z||0===m||i[m-1]!==z){-1!==p&&p<m+1&&(p=i.indexOf(S,m+1));var y=w(-1===(_=-1!==_&&_<m+1?i.indexOf(O,m+1):_)?p:Math.min(p,_));if(i.substr(m+1+y,e)===S){d.push(i.substring(M,m).replace(g,F)),i[M=m+1+y+e]!==F&&(m=i.indexOf(F,M)),-1!==p&&p<M&&(p=i.indexOf(S,M)),-1!==_&&_<M&&(_=i.indexOf(O,M));break}y=w(_);if(i.substring(m+1+y,m+1+y+s)===O){if(d.push(i.substring(M,m).replace(g,F)),E(m+1+y+s),-1!==p&&p<M&&(p=i.indexOf(S,M)),m=i.indexOf(F,M),o&&(R(),j))return v();if(I&&h.length>=I)return v(!0);break}u.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:h.length,index:M}),m++}}else if(x&&0===d.length&&i.substring(M,M+a)===x){if(-1===_)return v();M=_+s,_=i.indexOf(O,M),-1!==p&&p<M&&(p=i.indexOf(S,M))}else if(-1!==p&&(p<_||-1===_))d.push(i.substring(M,p)),M=p+e,p=i.indexOf(S,M);else{if(-1===_)break;if(d.push(i.substring(M,_)),E(_+s),o&&(R(),j))return v();if(I&&h.length>=I)return v(!0)}return b();function k(e){h.push(e),l=M}function w(e){var t=0;return t=-1!==e&&(e=i.substring(m+1,e))&&""===e.trimStart()?e.length:t}function b(e){return r||(void 0===e&&(e=i.substring(M)),d.push(e),M=n,k(d),o&&R()),v()}function E(e){M=e,k(d),d=[],_=i.indexOf(O,M)}function v(e){if(C.header&&!t&&h.length&&!L){var s=h[0],a=Object.create(null),o=new Set(s);let n=!1;for(let r=0;r<s.length;r++){let i=q(s[r]);if(a[i=U(C.transformHeader)?C.transformHeader(i,r):i]){let e,t=a[i];for(;e=i+"_"+t,t++,o.has(e););o.add(e),s[r]=e,a[i]=t,n=!0,(D=null===D?{}:D)[e]=i}else a[i]=1,s[r]=i;o.add(i)}n&&console.warn("Duplicate headers found and renamed."),L=!0}return{data:h,errors:u,meta:{delimiter:S,linebreak:O,aborted:j,truncated:!!e,cursor:l+(t||0),renamedHeaders:D}}}function R(){T(v()),h=[],u=[]}},this.abort=function(){j=!0},this.getCharIndex=function(){return M}}function p(e){var t=e.data,i=o[t.workerId],r=!1;if(t.error)i.userError(t.error,t.file);else if(t.results&&t.results.data){var n={abort:function(){r=!0,_(t.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:g,resume:g};if(U(i.userStep)){for(var s=0;s<t.results.data.length&&(i.userStep({data:t.results.data[s],errors:t.results.errors,meta:t.results.meta},n),!r);s++);delete t.results}else U(i.userChunk)&&(i.userChunk(t.results,n,t.file),delete t.results)}t.finished&&!r&&_(t.workerId,t.results)}function _(e,t){var i=o[e];U(i.userComplete)&&i.userComplete(t),i.terminate(),delete o[e]}function g(){throw new Error("Not implemented.")}function E(e){if("object"!=typeof e||null===e)return e;var t,i=Array.isArray(e)?[]:{};for(t in e)i[t]=E(e[t]);return i}function m(e,t){return function(){e.apply(t,arguments)}}function U(e){return"function"==typeof e}return w.parse=function(e,t){var i=(t=t||{}).dynamicTyping||!1;U(i)&&(t.dynamicTypingFunction=i,i={});if(t.dynamicTyping=i,t.transform=!!U(t.transform)&&t.transform,void 0!==t.downloadTimeout){var i=parseInt(t.downloadTimeout);if(isNaN(i))throw new Error("Config downloadTimeout value ("+t.downloadTimeout+") not parsable by parseInt(val).");t.downloadTimeout=i}if(!t.worker||!w.WORKERS_SUPPORTED)return i=null,w.NODE_STREAM_INPUT,"string"==typeof e?(e=q(e),i=new(t.download?d:f)(t)):!0===e.readable&&U(e.read)&&U(e.on)?i=new c(t):(n.File&&e instanceof File||e instanceof Object)&&(i=new l(t)),i.stream(e);(i=(()=>{var e;return!!w.WORKERS_SUPPORTED&&(e=(()=>{var e=n.URL||n.webkitURL||null,t=r.toString();return w.BLOB_URL||(w.BLOB_URL=e.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",t,")();"],{type:"text/javascript"})))})(),(e=new n.Worker(e)).onmessage=p,e.id=h++,o[e.id]=e)})()).userStep=t.step,i.userChunk=t.chunk,i.userComplete=t.complete,i.userError=t.error,t.step=U(t.step),t.chunk=U(t.chunk),t.complete=U(t.complete),t.error=U(t.error),delete t.worker,i.postMessage({input:e,config:t,workerId:i.id})},w.unparse=function(e,t){var s=!1,g=!0,m=",",y="\r\n",a='"',o=a+a,i=!1,r=null,h=!1,u=((()=>{if("object"==typeof t){if("string"!=typeof t.delimiter||w.BAD_DELIMITERS.filter(function(e){return-1!==t.delimiter.indexOf(e)}).length||(m=t.delimiter),"boolean"!=typeof t.quotes&&"function"!=typeof t.quotes&&!Array.isArray(t.quotes)||(s=t.quotes),"boolean"!=typeof t.skipEmptyLines&&"string"!=typeof t.skipEmptyLines||(i=t.skipEmptyLines),"string"==typeof t.newline&&(y=t.newline),"string"==typeof t.quoteChar&&(a=t.quoteChar,o=a+a),"boolean"==typeof t.header&&(g=t.header),Array.isArray(t.columns)){if(0===t.columns.length)throw new Error("Option columns is empty");r=t.columns}void 0!==t.escapeChar&&(o=t.escapeChar+a),t.escapeFormulae instanceof RegExp?h=t.escapeFormulae:"boolean"==typeof t.escapeFormulae&&t.escapeFormulae&&(h=/^[=+\-@\t\r].*$/)}})(),new RegExp(P(a),"g"));"string"==typeof e&&(e=JSON.parse(e));if(Array.isArray(e)){if(!e.length)return n(r,e,i);if(Array.isArray(e[0]))return n(null,e,i);if("object"==typeof e[0])return n(r||Object.keys(e[0]),e,i)}else if("object"==typeof e)return"string"==typeof e.data&&(e.data=JSON.parse(e.data)),Array.isArray(e.data)&&(e.fields||(e.fields=e.meta&&e.meta.fields||r),e.fields||(e.fields=Array.isArray(e.data[0])?e.fields:"object"==typeof e.data[0]?Object.keys(e.data[0]):[]),Array.isArray(e.data[0])||"object"==typeof e.data[0]||(e.data=[e.data])),n(e.fields||[],e.data||[],i);throw new Error("Unable to serialize unrecognized input");function n(e,t,i){var r="",n=("string"==typeof e&&(e=JSON.parse(e)),"string"==typeof t&&(t=JSON.parse(t)),Array.isArray(e)&&0<e.length),s=!Array.isArray(t[0]);if(n&&g){for(var a=0;a<e.length;a++)0<a&&(r+=m),r+=k(e[a],a);0<t.length&&(r+=y)}for(var o=0;o<t.length;o++){var h=(n?e:t[o]).length,u=!1,d=n?0===Object.keys(t[o]).length:0===t[o].length;if(i&&!n&&(u="greedy"===i?""===t[o].join("").trim():1===t[o].length&&(null==t[o][0]||0===t[o][0].length)),"greedy"===i&&n){for(var l=[],f=0;f<h;f++){var c=s?e[f]:f;l.push(t[o][c])}u=""===l.join("").trim()}if(!u){for(var p=0;p<h;p++){0<p&&!d&&(r+=m);var _=n&&s?e[p]:p;r+=k(t[o][_],p)}o<t.length-1&&(!i||0<h&&!d)&&(r+=y)}}return r}function k(e,t){var i,r,n;return null==e?"":e.constructor===Date?isNaN(e.getTime())?"":e.toISOString():(n=!1,i=e.toString(),h&&"number"!=typeof e&&"bigint"!=typeof e&&"boolean"!=typeof e&&h.test(i)&&(e=i="'"+i,n=!0),r=i.replace(u,o),(n=n||!0===s||"function"==typeof s&&s(e,t)||Array.isArray(s)&&s[t]||((e,t)=>{for(var i=0;i<t.length;i++)if(-1<e.indexOf(t[i]))return!0;return!1})(r,w.BAD_DELIMITERS)||-1<r.indexOf(m)||-1<i.indexOf(a)||" "===r.charAt(0)||" "===r.charAt(r.length-1))?a+r+a:r)}},w.RECORD_SEP=String.fromCharCode(30),w.UNIT_SEP=String.fromCharCode(31),w.BYTE_ORDER_MARK="\ufeff",w.BAD_DELIMITERS=["\r","\n",'"',w.BYTE_ORDER_MARK],w.WORKERS_SUPPORTED=!s&&!!n.Worker,w.NODE_STREAM_INPUT=1,w.LocalChunkSize=10485760,w.RemoteChunkSize=5242880,w.DefaultDelimiter=",",w.Parser=b,w.ParserHandle=i,w.NetworkStreamer=d,w.FileStreamer=l,w.StringStreamer=f,w.ReadableStreamStreamer=c,a&&(n.onmessage=function(e){e=e.data;void 0===w.WORKER_ID&&e&&(w.WORKER_ID=e.workerId);"string"==typeof e.input?n.postMessage({workerId:w.WORKER_ID,results:w.parse(e.input,e.config),finished:!0}):(n.File&&e.input instanceof File||e.input instanceof Object)&&(e=w.parse(e.input,e.config))&&n.postMessage({workerId:w.WORKER_ID,results:e,finished:!0})}),(d.prototype=Object.create(u.prototype)).constructor=d,(l.prototype=Object.create(u.prototype)).constructor=l,(f.prototype=Object.create(f.prototype)).constructor=f,(c.prototype=Object.create(u.prototype)).constructor=c,w});

;
// Banco de ejercicios con práctica intercalada dentro del mismo dominio
// (Obliga a elegir el método adecuado en cada ejercicio)
const BANCO_EJERCICIOS = {
  cuantitativo: [
    {
      id: "rc-1",
      tema: "Porcentajes · Descuentos sucesivos",
      pregunta: "Un libro universitario cuesta $80.000. Tiene un 20 % de descuento en la librería y, por pagar con carné estudiantil, te hacen un 10 % adicional sobre el precio ya rebajado. ¿Cuánto pagas al final?",
      pista: "Calcula primero el 20 % de $80.000, réstalo, y luego aplica el 10 % sobre ese nuevo valor (no sumes 20 % + 10 %).",
      explicacion: "Pagas $57.600. Paso 1: El 20 % de $80.000 es $16.000, así que queda en $64.000. Paso 2: El 10 % de $64.000 es $6.400. Al restarlo ($64.000 - $6.400), el valor final es $57.600."
    },
    {
      id: "rc-2",
      tema: "Proporcionalidad · Regla de tres inversa",
      pregunta: "Para digitalizar el archivo de una investigación, 3 monitores tardan 12 horas trabajando al mismo ritmo. Si se suman 3 monitores más (6 en total), ¿cuántas horas tardarán?",
      pista: "Identifica si la relación es directa o inversa: a más personas trabajando, ¿tardan más o menos tiempo?",
      explicacion: "Tardarán 6 horas. Es una proporción inversa: si se duplica el equipo de trabajo (de 3 a 6 personas), el tiempo se reduce a la mitad (3 × 12 = 36 horas-persona; 36 ÷ 6 = 6 horas)."
    },
    {
      id: "rc-3",
      tema: "Porcentajes · Variación porcentual",
      pregunta: "En una encuesta de primer semestre, el número de estudiantes que usa tutorías pasó de 40 en febrero a 50 en marzo. ¿En qué porcentaje aumentó la asistencia?",
      pista: "Divide el aumento real (diferencia entre marzo y febrero) entre el valor inicial (febrero) y multiplica por 100.",
      explicacion: "Aumentó un 25 %. La diferencia es de 10 estudiantes (50 - 40). Al comparar ese aumento con la base inicial de 40: (10 ÷ 40) = 0,25, lo que equivale al 25 %."
    }
  ],
  lectura: [
    {
      id: "la-1",
      tema: "Lectura crítica · Tesis principal",
      pregunta: "Lee el fragmento: «Aunque las plataformas digitales facilitan el acceso a miles de artículos, leer en pantalla sin un propósito definido suele fragmentar la atención. Por ello, la lectura académica exige formular preguntas previas antes de abrir un texto». ¿Cuál es la idea central que defiende el autor?",
      pista: "Busca la oración que propone una solución o postura frente al problema mencionado al inicio.",
      explicacion: "La tesis es que la lectura académica requiere definir preguntas previas para evitar la dispersión en entornos digitales. El acceso a textos por sí solo no garantiza comprensión."
    },
    {
      id: "la-2",
      tema: "Lectura crítica · Inferencia lógica",
      pregunta: "Lee el fragmento: «En un estudio ficticio, los estudiantes que escribieron un resumen de dos líneas al cerrar su bloque de estudio recordaron el 65 % de los conceptos a la semana siguiente, mientras que quienes solo releyeron sus apuntes recordaron el 28 %». ¿Qué se puede inferir válidamente?",
      pista: "Compara el efecto de ambas acciones sin exagerar hacia conclusiones que el texto no menciona.",
      explicacion: "En este ejemplo ficticio, el grupo que resumió recordó una proporción mayor. Los datos por sí solos no demuestran que resumir haya causado la diferencia."
    },
    {
      id: "la-3",
      tema: "Lectura crítica · Función de conectores",
      pregunta: "En el enunciado: «El estudiante asistió a todas las sesiones de nivelación; sin embargo, mantuvo el mismo método pasivo de subrayado y no mejoró su desempeño». ¿Qué función cumple la expresión «sin embargo»?",
      pista: "Observa la relación entre asistir a clase (acción positiva) y no mejorar el desempeño (resultado inesperado).",
      explicacion: "Cumple una función adversativa (de contraste u oposición): introduce un resultado que contradice la expectativa generada por la primera parte de la oración."
    }
  ]
};


;
!function(f){typeof module!='undefined'&&typeof exports=='object'?module.exports=f():typeof define!='undefined'&&define.amd?define(f):(typeof self!='undefined'?self:this).fflate=f()}(function(){var _e={};"use strict";_e.deflate=xt,_e.deflateSync=zt,_e.inflate=St,_e.inflateSync=At,_e.gzip=Tt,_e.compress=Tt,_e.gzipSync=It,_e.compressSync=It,_e.gunzip=Ft,_e.gunzipSync=qt,_e.zlib=jt,_e.zlibSync=Gt,_e.unzlib=Bt,_e.unzlibSync=Ht,_e.gzip=Tt,_e.compress=Tt,_e.decompress=Vt,_e.decompressSync=Yt,_e.strToU8=tn,_e.strFromU8=nn,_e.zip=mn,_e.zipSync=bn,_e.unzip=Sn,_e.unzipSync=An;var t=(typeof module!='undefined'&&typeof exports=='object'?function(_f){"use strict";var e,t,r,n=";var __w=require('worker_threads');__w.parentPort.on('message',function(m){onmessage({data:m})}),postMessage=function(m,t){__w.parentPort.postMessage(m,t)},close=process.exit;self=global";try{e=require("worker_threads"),t=e.Worker,r=e.isMarkedAsUntransferable}catch(e){}_f.default=t?function(e,o,s,a){var u=!1,i=new t(e+n,{eval:!0}).on("error",function(e){return a(e,null)}).on("message",function(e){return a(null,e)}).on("exit",function(e){e&&!u&&a(Error("exited with code "+e),null)});return i.postMessage(s),i.postMessage=function(e,n){r&&n&&(n=n.filter(function(e){return!r(e)})),t.prototype.postMessage.call(i,e,n)},i.terminate=function(){return u=!0,t.prototype.terminate.call(i)},i}:function(e,t,r,n){setImmediate(function(){return n(Error("async operations unsupported - update to Node 12+ (or Node 10-11 with the --experimental-worker CLI flag)"),null)});var o=function(){};return{terminate:o,postMessage:o}};return _f}:function(_f){"use strict";var e={};_f.default=function(r,t,s,a){var n=new Worker(e[t]||(e[t]=URL.createObjectURL(new Blob([r+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return n.onmessage=function(e){var r=e.data,t=r.$e$;if(t){var s=Error(t[0]);s.code=t[1],s.stack=t[2],a(s,null)}else a(null,r)},n.postMessage(s),n};return _f})({}),n=Uint8Array,r=Uint16Array,e=Int32Array,i=new n([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),o=new n([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),s=new n([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),a=function(t,n){for(var i=new r(31),o=0;o<31;++o)i[o]=n+=1<<t[o-1];var s=new e(i[30]);for(o=1;o<30;++o)for(var a=i[o];a<i[o+1];++a)s[a]=a-i[o]<<5|o;return{b:i,r:s}},u=a(i,2),h=u.b,f=u.r;h[28]=258,f[258]=28;for(var c=a(o,0),l=c.b,p=c.r,v=new r(32768),d=0;d<32768;++d){var g=(43690&d)>>1|(21845&d)<<1;v[d]=((65280&(g=(61680&(g=(52428&g)>>2|(13107&g)<<2))>>4|(3855&g)<<4))>>8|(255&g)<<8)>>1}var y=function(t,n,e){for(var i=t.length,o=0,s=new r(n);o<i;++o)t[o]&&++s[t[o]-1];var a,u=new r(n);for(o=1;o<n;++o)u[o]=u[o-1]+s[o-1]<<1;if(e){a=new r(1<<n);var h=15-n;for(o=0;o<i;++o)if(t[o])for(var f=o<<4|t[o],c=n-t[o],l=u[t[o]-1]++<<c,p=l|(1<<c)-1;l<=p;++l)a[v[l]>>h]=f}else for(a=new r(i),o=0;o<i;++o)t[o]&&(a[o]=v[u[t[o]-1]++]>>15-t[o]);return a},m=new n(288);for(d=0;d<144;++d)m[d]=8;for(d=144;d<256;++d)m[d]=9;for(d=256;d<280;++d)m[d]=7;for(d=280;d<288;++d)m[d]=8;var b=new n(32);for(d=0;d<32;++d)b[d]=5;var w=y(m,9,0),x=y(m,9,1),z=y(b,5,0),k=y(b,5,1),M=function(t){for(var n=t[0],r=1;r<t.length;++r)t[r]>n&&(n=t[r]);return n},S=function(t,n,r){var e=n/8|0;return(t[e]|t[e+1]<<8)>>(7&n)&r},A=function(t,n){var r=n/8|0;return(t[r]|t[r+1]<<8|t[r+2]<<16)>>(7&n)},D=function(t){return(t+7)/8|0},C=function(t,r,e){return(null==r||r<0)&&(r=0),(null==e||e>t.length)&&(e=t.length),new n(t.subarray(r,e))};_e.FlateErrorCode={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,InvalidExtraField:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14,CommentTooLong:15};var T=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],I=function(t,n,r){var e=Error(n||T[t]);if(e.code=t,Error.captureStackTrace&&Error.captureStackTrace(e,I),!r)throw e;return e},U=function(t,r,e,a){var u=t.length,f=a?a.length:0,c=8*u,p=!e,v=r.i,d=p||2!=v,g=r.f||0,m=r.p||0,b=r.b||0,w=r.l,z=r.d,T=r.m,U=r.n;if(!u||g&&!w)return p?new n(0):e.subarray(0,r.b||0);p&&(e=new n(3*u));var O=function(t){var r=e.length;if(t>r){var i=new n(Math.max(2*r,t));i.set(e),e=i}};do{if(!w){g=S(t,m,1);var F=S(t,m+1,3);if(m+=3,!F){var q=t[(V=D(m)+4)-4]|t[V-3]<<8,E=V+q;if(E>u){v&&I(0);break}d&&O(b+q),e.set(t.subarray(V,Math.min(E,V+e.length-b)),b),r.b=b+=q,r.p=m=8*E,r.f=g;continue}if(1==F)w=x,z=k,T=9,U=5;else if(2==F){var Z=S(t,m,31)+257,j=S(t,m+10,15)+4,G=Z+S(t,m+5,31)+1;m+=14;for(var $=new n(G),L=new n(19),B=0;B<j;++B)L[s[B]]=S(t,m+3*B,7);m+=3*j;var H=M(L),N=(1<<H)-1,P=y(L,H,1);for(B=0;B<G;){var V,Y=P[S(t,m,N)];if(m+=15&Y,(V=Y>>4)<16)$[B++]=V;else{var J=0,K=0;for(16==V?(K=3+S(t,m,3),m+=2,J=$[B-1]):17==V?(K=3+S(t,m,7),m+=3):18==V&&(K=11+S(t,m,127),m+=7);K--;)$[B++]=J}}var Q=$.subarray(0,Z),R=$.subarray(Z);T=M(Q),U=M(R),w=y(Q,T,1),z=y(R,U,1)}else I(1);if(m>c){v&&I(0);break}}d&&O(b+131072);for(var W=(1<<T)-1,X=(1<<U)-1,_=m;;_=m){var tt=(J=w[A(t,m)&W])>>4;if((m+=15&J)>c){v&&I(0);break}if(J||I(2),tt<256)e[b++]=tt;else{if(256==tt){_=m,w=null;break}var nt=tt-254;tt>264&&(nt=S(t,m,(1<<(it=i[B=tt-257]))-1)+h[B],m+=it);var rt=z[A(t,m)&X],et=rt>>4;if(rt||I(3),m+=15&rt,R=l[et],et>3){var it=o[et];R+=A(t,m)&(1<<it)-1,m+=it}if(m>c){v&&I(0);break}d&&O(b+131072);var ot=b+nt;if(b<R){var st=f-R,at=Math.min(R,ot);for(st+b<0&&I(3);b<at;++b)e[b]=a[st+b]}for(;b<ot;++b)e[b]=e[b-R]}}r.l=w,r.p=_,r.b=b,r.f=g,w&&(g=1,r.m=T,r.d=z,r.n=U)}while(!g&&(d||b<e.length));return b!=e.length&&p?C(e,0,b):e.subarray(0,b)},O=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8},F=function(t,n,r){var e=n/8|0;t[e]|=r<<=7&n,t[e+1]|=r>>8,t[e+2]|=r>>16},q=function(t,e){for(var i=[],o=0;o<t.length;++o)t[o]&&i.push({s:o,f:t[o]});var s=i.length,a=i.slice();if(s<=1){var u=s&&i[0].s,h=new n(u+1);return h[u]=1,{t:h,l:1}}i.sort(function(t,n){return t.f-n.f}),i.push({s:-1,f:25001});var f=i[0],c=i[1],l=0,p=1,v=2;for(i[0]={s:-1,f:f.f+c.f,l:f,r:c};p!=s-1;)f=i[i[l].f<i[v].f?l++:v++],c=i[l!=p&&i[l].f<i[v].f?l++:v++],i[p++]={s:-1,f:f.f+c.f,l:f,r:c};var d=a[0].s;for(o=1;o<s;++o)a[o].s>d&&(d=a[o].s);var g=new r(d+1),y=E(i[p-1],g,0);if(y>e){o=0;var m=0,b=y-e,w=1<<b;for(a.sort(function(t,n){return g[n.s]-g[t.s]||t.f-n.f});o<s;++o){var x=a[o].s;if(!(g[x]>e))break;m+=w-(1<<y-g[x]),g[x]=e}for(m>>=b;m>0;){var z=a[o].s;g[z]<e?m-=1<<e-g[z]++-1:++o}for(;o>=0&&m;--o){var k=a[o].s;g[k]==e&&(--g[k],++m)}y=e}return{t:new n(g),l:y}},E=function(t,n,r){return-1==t.s?Math.max(E(t.l,n,r+1),E(t.r,n,r+1)):n[t.s]=r},Z=function(t){for(var n=t.length;n&&!t[--n];);for(var e=new r(++n),i=0,o=t[0],s=1,a=function(t){e[i++]=t},u=1;u<=n;++u)if(t[u]==o&&u!=n)++s;else{if(!o&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(o),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(o);s=1,o=t[u]}return{c:e.subarray(0,i),n:n}},j=function(t,n){for(var r=0,e=0;e<n.length;++e)r+=t[e]*n[e];return r},G=function(t,n,r){var e=r.length,i=D(n+2);t[i]=e,t[i+1]=e>>8,t[i+2]=255^t[i],t[i+3]=255^t[i+1];for(var o=0;o<e;++o)t[i+o+4]=r[o];return 8*(i+4+e)},$=function(t,n,e,a,u,h,f,c,l,p,v){O(n,v++,e),++u[256];for(var d=q(u,15),g=d.t,x=d.l,k=q(h,15),M=k.t,S=k.l,A=Z(g),D=A.c,C=A.n,T=Z(M),I=T.c,U=T.n,E=new r(19),$=0;$<D.length;++$)++E[31&D[$]];for($=0;$<I.length;++$)++E[31&I[$]];for(var L=q(E,7),B=L.t,H=L.l,N=19;N>4&&!B[s[N-1]];--N);var P,V,Y,J,K=p+5<<3,Q=j(u,m)+j(h,b)+f,R=j(u,g)+j(h,M)+f+14+3*N+j(E,B)+2*E[16]+3*E[17]+7*E[18];if(l>=0&&K<=Q&&K<=R)return G(n,v,t.subarray(l,l+p));if(O(n,v,1+(R<Q)),v+=2,R<Q){P=y(g,x,0),V=g,Y=y(M,S,0),J=M;var W=y(B,H,0);for(O(n,v,C-257),O(n,v+5,U-1),O(n,v+10,N-4),v+=14,$=0;$<N;++$)O(n,v+3*$,B[s[$]]);v+=3*N;for(var X=[D,I],_=0;_<2;++_){var tt=X[_];for($=0;$<tt.length;++$)O(n,v,W[rt=31&tt[$]]),v+=B[rt],rt>15&&(O(n,v,tt[$]>>5&127),v+=tt[$]>>12)}}else P=w,V=m,Y=z,J=b;for($=0;$<c;++$){var nt=a[$];if(nt>255){var rt;F(n,v,P[257+(rt=nt>>18&31)]),v+=V[rt+257],rt>7&&(O(n,v,nt>>23&31),v+=i[rt]);var et=31&nt;F(n,v,Y[et]),v+=J[et],et>3&&(F(n,v,nt>>5&8191),v+=o[et])}else F(n,v,P[nt]),v+=V[nt]}return F(n,v,P[256]),v+V[256]},L=new e([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),B=new n(0),H=function(t,s,a,u,h,c){var l=null==c.z?t.length:c.z,v=new n(u+l+5*(1+Math.ceil(l/7e3))+h),d=v.subarray(u,v.length-h),g=c.l,y=7&(c.r||0),m=c.w||0;if(s){y&&(d[0]=c.r>>3);for(var b=L[s-1],w=b>>13,x=8191&b,z=(1<<a)-1,k=c.p||new r(32768),M=c.h||new r(z+1),S=Math.ceil(a/3),A=2*S,T=function(n){return(t[n]^t[n+1]<<S^t[n+2]<<A)&z},I=new e(25e3),U=new r(288),O=new r(32),F=0,q=0,E=c.i||0,Z=0,j=m;E+2<l;++E){var B=T(E),H=32767&E,N=M[B];if(k[H]=N,M[B]=H,m<=E){var P=l-E;if((F>7e3||Z>24576)&&(P>423||!g)){y=$(t,d,0,I,U,O,q,Z,j,E-j,y),Z=F=q=0,j=E;for(var V=0;V<286;++V)U[V]=0;for(V=0;V<30;++V)O[V]=0}var Y=2,J=0,K=x,Q=H-N&32767;if(P>2&&B==T(E-Q))for(var R=Math.min(w,P)-1,W=Math.min(32767,E),X=Math.min(258,P);Q<=W&&--K&&H!=N;){if(t[E+Y]==t[E+Y-Q]){for(var _=0;_<X&&t[E+_]==t[E+_-Q];++_);if(_>Y){if(Y=_,J=Q,_>R)break;var tt=Math.min(Q,_-2),nt=0;for(V=0;V<tt;++V){var rt=E-Q+V&32767,et=rt-k[rt]&32767;et>nt&&(nt=et,N=rt)}}}Q+=(H=N)-(N=k[H])&32767}if(J){I[Z++]=268435456|f[Y]<<18|p[J];var it=31&f[Y],ot=31&p[J];q+=i[it]+o[ot],++U[257+it],++O[ot],m=E+Y,++F}else I[Z++]=t[E],++U[t[E]]}}for(E=Math.max(E,m);E<l;++E)I[Z++]=t[E],++U[t[E]];y=$(t,d,g,I,U,O,q,Z,j,E-j,y),g||(c.r=7&y|d[y/8|0]<<3,y-=7,c.h=M,c.p=k,c.i=E)}else{var st=Math.max(l,m+g);for(E=m;E<st;E+=65535){var at=E+65535;at>=l&&(d[y/8|0]=g,at=l),y=G(d,y+1,t.subarray(E,at))}c.i=l}return C(v,0,u+D(y)+h)},N=function(){for(var t=new Int32Array(256),n=0;n<256;++n){for(var r=n,e=9;--e;)r=(1&r&&-306674912)^r>>>1;t[n]=r}return t}(),P=function(){var t=-1;return{p:function(n){for(var r=t,e=0;e<n.length;++e)r=N[255&r^n[e]]^r>>>8;t=r},d:function(){return~t}}},V=function(){var t=1,n=0;return{p:function(r){for(var e=t,i=n,o=0|r.length,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=e+=r[s];e=(65535&e)+15*(e>>16),i=(65535&i)+15*(i>>16)}t=e,n=i},d:function(){return(255&(t%=65521))<<24|(65280&t)<<8|(255&(n%=65521))<<8|n>>8}}},Y=function(t,r,e,i,o){if(!o&&(o={l:1},r.dictionary)){var s=r.dictionary.subarray(-32768),a=new n(s.length+t.length);a.set(s),a.set(t,s.length),t=a,o.w=s.length}return H(t,null==r.level?6:r.level,null==r.mem?o.l?Math.ceil(1.5*Math.max(8,Math.min(13,Math.log(t.length)))):20:12+r.mem,e,i,o)},J=function(t,n){var r={};for(var e in t)r[e]=t[e];for(var e in n)r[e]=n[e];return r},K=function(t,n,r){for(var e=t(),i=""+t,o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<e.length;++s){var a=e[s],u=o[s];if("function"==typeof a){n+=";"+u+"=";var h=""+a;if(a.prototype)if(-1!=h.indexOf("[native code]")){var f=h.indexOf(" ",8)+1;n+=h.slice(f,h.indexOf("(",f))}else for(var c in n+=h,a.prototype)n+=";"+u+".prototype."+c+"="+a.prototype[c];else n+=h}else r[u]=a}return n},Q=[],R=function(n,r,e,i,o){if(!Q[i]){for(var s="",a={},u=0;u<n.length;++u)s=K(n[u],s,a);Q[i]={c:s,e:a}}var h=J({},Q[i].e);return(0,t.default)(Q[i].c+";$x$="+e+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+r+"}",i,h,o)},W=function(){return[n,r,e,i,o,s,h,l,x,k,v,T,y,M,S,A,D,C,I,U,At,et,it]},X=function(){return[n,r,e,i,o,s,f,p,w,m,z,b,v,L,B,y,O,F,q,E,Z,j,G,$,D,C,H,Y,zt,et]},_=function(){return[lt,dt,ft,P,N]},tt=function(){return[pt,vt]},nt=function(){return[gt,ft,V]},rt=function(){return[yt]},et=function(t){return postMessage(t,[t.buffer])},it=function(t){return t&&{out:t.size&&new n(t.size),dictionary:t.dictionary}},ot=function(t,n,r,e,i,o){var s=R(r,"onmessage=$x$",e,i,function(t,n){s.terminate(),o(t,n)});return s.postMessage([t,n],n.consume?[t.buffer]:[]),function(){s.terminate()}},st=function(t,n,r,e,i,o,s){var a=0,u=R(t,"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",e,i,function(t,r){n.ondata||I(5),t?(u.terminate(),n.ondata(t,null,null)):Array.isArray(r)?1==r.length?(n.queuedSize-=r[0],n.ondrain&&n.ondrain(r[0]),3!=a||n.queuedSize||u.terminate()):(r[1]&&(a|=2),n.ondata(t,r[0],r[1])):s(r)});u.postMessage(r),n.queuedSize=0,n.push=function(t,r){n.ondata||I(5),a&&n.ondata(I(4,0,1),null,null),n.queuedSize+=t.length,r&&(a|=1),u.postMessage([t,r],"[object ArrayBuffer]"==Object.prototype.toString.call(t.buffer)?[t.buffer]:[])},n.terminate=function(){u.terminate()},o&&(n.flush=function(t){u.postMessage([0,t])})},at=function(t,n){return t[n]|t[n+1]<<8},ut=function(t,n){return(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0},ht=function(t,n){return ut(t,n)+4294967296*ut(t,n+4)},ft=function(t,n,r){for(;r;++n)t[n]=r,r>>>=8},ct=function(t,n,r){for(;r;++n)r-=t[n]=r%256,r/=256},lt=function(t,n){var r=n.filename;if(t[0]=31,t[1]=139,t[2]=8,t[8]=n.level<2?4:9==n.level?2:0,t[9]=3,0!=n.mtime&&ft(t,4,Math.floor(new Date(n.mtime||Date.now())/1e3)),r){t[3]=8;for(var e=0;e<=r.length;++e)t[e+10]=r.charCodeAt(e)}},pt=function(t){31==t[0]&&139==t[1]&&8==t[2]||I(6,"invalid gzip data");var n=t[3],r=10;4&n&&(r+=2+(t[10]|t[11]<<8));for(var e=(n>>3&1)+(n>>4&1);e>0;e-=!t[r++]);return r+(2&n)},vt=function(t){var n=t.length;return(t[n-4]|t[n-3]<<8|t[n-2]<<16|t[n-1]<<24)>>>0},dt=function(t){return 10+(t.filename?t.filename.length+1:0)},gt=function(t,n){var r=n.level,e=0==r?0:r<6?1:9==r?3:2;if(t[0]=120,t[1]=e<<6|(n.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,n.dictionary){var i=V();i.p(n.dictionary),ft(t,2,i.d())}},yt=function(t,n){return(8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31)&&I(6,"invalid zlib data"),(t[1]>>5&1)==+!n&&I(6,"invalid zlib data: "+(32&t[1]?"need":"unexpected")+" dictionary"),2+(t[1]>>3&4)};function mt(t,n){return"function"==typeof t&&(n=t,t={}),this.ondata=n,t}var bt=function(){function t(t,r){if("function"==typeof t&&(r=t,t={}),this.ondata=r,this.o=t||{},this.s={l:0,z:0},this.b=new n(98304),this.o.dictionary){var e=this.o.dictionary.subarray(-32768);this.b.set(e),this.s.z=this.s.w=e.length}}return t.prototype.p=function(t,n){this.ondata(Y(t,this.o,0,0,this.s),n)},t.prototype.push=function(t,r){this.ondata||I(5),this.s.l&&I(4);var e=t.length+this.s.z;if(e>this.b.length){if(e>2*this.b.length-32768){var i=new n(-32768&e);i.set(this.b.subarray(0,this.s.z)),this.b=i}var o=this.b.length-this.s.z;this.b.set(t.subarray(0,o),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(o),32768),this.s.z=t.length-o+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=1&r,(this.s.z>this.s.w+8191||r)&&(this.p(this.b,r||!1),this.s.w=this.s.i,this.s.i-=2),r&&(this.s=this.o={l:1},this.b=B)},t.prototype.flush=function(t){if(this.ondata||I(5),this.s.l&&I(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var r=new n(6);r[0]=this.s.r>>3;var e=G(r,1+(7&this.s.r),B);this.s.r=0,this.ondata(r.subarray(0,e>>3),!1)}},t}();_e.Deflate=bt;var wt=function(){return function(t,n){st([X,function(){return[bt]}],this,mt.call(this,t,n),function(t){return new bt(t)},6,1)}}();function xt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[X],function(t){return et(zt(t.data[0],t.data[1]))},0,r)}function zt(t,n){return Y(t,n||{},0,0)}_e.AsyncDeflate=wt;var kt=function(){function t(t,r){"function"==typeof t&&(r=t,t={}),this.ondata=r;var e=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:e?e.length:0},this.o=new n(32768),this.p=new n(0),e&&this.o.set(e)}return t.prototype.e=function(t){if(this.ondata||I(5),this.d&&I(4),this.p.length){if(t.length){var r=new n(this.p.length+t.length);r.set(this.p),r.set(t,this.p.length),this.p=r}}else this.p=t},t.prototype.c=function(t){this.s.i=+(this.d=t||!1);var r=this.s.b,e=U(this.p,this.s,this.o);if(this.ondata(C(e,r,this.s.b),this.d),this.o=new n(e.buffer,e.byteOffset),this.s.b>262144){var i=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new n(524288)),this.o.set(i),this.s.b=32768}this.p=C(this.p,this.s.p/8|0),this.s.p&=7},t.prototype.push=function(t,n){this.e(t),this.c(n)},t}();_e.Inflate=kt;var Mt=function(){return function(t,n){st([W,function(){return[kt]}],this,mt.call(this,t,n),function(t){return new kt(t)},7,0)}}();function St(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[W],function(t){return et(At(t.data[0],it(t.data[1])))},1,r)}function At(t,n){return U(t,{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncInflate=Mt;var Dt=function(){function t(t,n){this.c=P(),this.l=0,this.v=1,bt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),this.l+=t.length,bt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=Y(t,this.o,this.v&&dt(this.o),n&&8,this.s);this.v&&(lt(r,this.o),this.v=0),n&&(ft(r,r.length-8,this.c.d()),ft(r,r.length-4,this.l)),this.ondata(r,n)},t.prototype.flush=function(t){bt.prototype.flush.call(this,t)},t}();_e.Gzip=Dt,_e.Compress=Dt;var Ct=function(){return function(t,n){st([X,_,function(){return[bt,Dt]}],this,mt.call(this,t,n),function(t){return new Dt(t)},8,1)}}();function Tt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[X,_,function(){return[It]}],function(t){return et(It(t.data[0],t.data[1]))},2,r)}function It(t,n){n||(n={});var r=P(),e=t.length;r.p(t);var i=Y(t,n,dt(n),8),o=i.length;return lt(i,n),ft(i,o-8,r.d()),ft(i,o-4,e),i}_e.AsyncGzip=Ct,_e.AsyncCompress=Ct;var Ut=function(){function t(t,n){this.v=1,this.r=0,kt.call(this,t,n)}return t.prototype.push=function(t,r){for(;;){if(kt.prototype.e.call(this,t),this.r+=t.length,this.v){var e=this.p.subarray(this.v-1),i=e.length>3?pt(e):4;if(i>e.length){if(!r)return}else this.v>1&&this.onmember&&this.onmember(this.r-e.length);this.p=e.subarray(i),this.v=0}if(kt.prototype.c.call(this,0),!this.s.f||this.s.l)break;this.v=D(this.s.p)+9,this.s={i:0},this.o=new n(0),t=new n(0)}r&&kt.prototype.c.call(this,r)},t}();_e.Gunzip=Ut;var Ot=function(){return function(t,n){var r=this;st([W,tt,function(){return[kt,Ut]}],this,mt.call(this,t,n),function(t){var n=new Ut(t);return n.onmember=function(t){return postMessage(t)},n},9,0,function(t){return r.onmember&&r.onmember(t)})}}();function Ft(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[W,tt,function(){return[qt]}],function(t){return et(qt(t.data[0],t.data[1]))},3,r)}function qt(t,r){var e=pt(t),i=t.length-e-8,o=vt(t);return(i<0||o>1032*i)&&I(6,"invalid gzip data"),U(t.subarray(e,-8),{i:2},r&&r.out||new n(o),r&&r.dictionary)}_e.AsyncGunzip=Ot;var Et=function(){function t(t,n){this.c=V(),this.v=1,bt.call(this,t,n)}return t.prototype.push=function(t,n){this.c.p(t),bt.prototype.push.call(this,t,n)},t.prototype.p=function(t,n){var r=Y(t,this.o,this.v&&(this.o.dictionary?6:2),n&&4,this.s);this.v&&(gt(r,this.o),this.v=0),n&&ft(r,r.length-4,this.c.d()),this.ondata(r,n)},t.prototype.flush=function(t){bt.prototype.flush.call(this,t)},t}();_e.Zlib=Et;var Zt=function(){return function(t,n){st([X,nt,function(){return[bt,Et]}],this,mt.call(this,t,n),function(t){return new Et(t)},10,1)}}();function jt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[X,nt,function(){return[Gt]}],function(t){return et(Gt(t.data[0],t.data[1]))},4,r)}function Gt(t,n){n||(n={});var r=V();r.p(t);var e=Y(t,n,n.dictionary?6:2,4);return gt(e,n),ft(e,e.length-4,r.d()),e}_e.AsyncZlib=Zt;var $t=function(){function t(t,n){kt.call(this,t,n),this.v=t&&t.dictionary?2:1}return t.prototype.push=function(t,n){if(kt.prototype.e.call(this,t),this.v){if(this.p.length<6&&!n)return;this.p=this.p.subarray(yt(this.p,this.v-1)),this.v=0}n&&(this.p.length<4&&I(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),kt.prototype.c.call(this,n)},t}();_e.Unzlib=$t;var Lt=function(){return function(t,n){st([W,rt,function(){return[kt,$t]}],this,mt.call(this,t,n),function(t){return new $t(t)},11,0)}}();function Bt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),ot(t,n,[W,rt,function(){return[Ht]}],function(t){return et(Ht(t.data[0],it(t.data[1])))},5,r)}function Ht(t,n){return U(t.subarray(yt(t,n&&n.dictionary),-4),{i:2},n&&n.out,n&&n.dictionary)}_e.AsyncUnzlib=Lt;var Nt=function(){function t(t,n){this.o=mt.call(this,t,n)||{},this.G=Ut,this.I=kt,this.Z=$t}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r){t.ondata(n,r)}},t.prototype.push=function(t,r){if(this.ondata||I(5),this.s)this.s.push(t,r);else{if(this.p&&this.p.length){var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length),this.p=e}else this.p=t;(this.p.length>2||r)&&(this.s=31==this.p[0]&&139==this.p[1]&&8==this.p[2]?new this.G(this.o):8!=(15&this.p[0])||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,r),this.p=null)}},t}();_e.Decompress=Nt;var Pt=function(){function t(t,n){Nt.call(this,t,n),this.queuedSize=0,this.G=Ot,this.I=Mt,this.Z=Lt}return t.prototype.i=function(){var t=this;this.s.ondata=function(n,r,e){t.ondata(n,r,e)},this.s.ondrain=function(n){t.queuedSize-=n,t.ondrain&&t.ondrain(n)}},t.prototype.push=function(t,n){this.queuedSize+=t.length,Nt.prototype.push.call(this,t,n)},t}();function Vt(t,n,r){return r||(r=n,n={}),"function"!=typeof r&&I(7),31==t[0]&&139==t[1]&&8==t[2]?Ft(t,n,r):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?St(t,n,r):Bt(t,n,r)}function Yt(t,n){return 31==t[0]&&139==t[1]&&8==t[2]?qt(t,n):8!=(15&t[0])||t[0]>>4>7||(t[0]<<8|t[1])%31?At(t,n):Ht(t,n)}_e.AsyncDecompress=Pt;var Jt=function(t,r,e,i){for(var o in t){var s=t[o],a=r+o,u=i;Array.isArray(s)&&(u=J(i,s[1]),s=s[0]),ArrayBuffer.isView(s)?e[a]=[s,u]:(e[a+="/"]=[new n(0),u],Jt(s,a,e,i))}},Kt="undefined"!=typeof TextEncoder&&new TextEncoder,Qt="undefined"!=typeof TextDecoder&&new TextDecoder,Rt=0;try{Qt.decode(B,{stream:!0}),Rt=1}catch(t){}var Wt=function(t){for(var n="",r=0;;){var e=t[r++],i=(e>127)+(e>223)+(e>239);if(r+i>t.length)return{s:n,r:C(t,r-1)};i?3==i?(e=((15&e)<<18|(63&t[r++])<<12|(63&t[r++])<<6|63&t[r++])-65536,n+=String.fromCharCode(55296|e>>10,56320|1023&e)):n+=String.fromCharCode(1&i?(31&e)<<6|63&t[r++]:(15&e)<<12|(63&t[r++])<<6|63&t[r++]):n+=String.fromCharCode(e)}},Xt=function(){function t(t){this.ondata=t,Rt?this.t=new TextDecoder:this.p=B}return t.prototype.push=function(t,r){if(this.ondata||I(5),r=!!r,this.t)return this.ondata(this.t.decode(t,{stream:!0}),r),void(r&&(this.t.decode().length&&I(8),this.t=null));this.p||I(4);var e=new n(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length);var i=Wt(e),o=i.s,s=i.r;r?(s.length&&I(8),this.p=null):this.p=s,this.ondata(o,r)},t}();_e.DecodeUTF8=Xt;var _t=function(){function t(t){this.ondata=t,this.p=""}return t.prototype.push=function(t,n){if(this.ondata||I(5),this.d&&I(4),(t=this.p+t)&&!n){var r=t.length-(55296==(64512&t.charCodeAt(t.length-1)));this.p=t.slice(r),t=t.slice(0,r)}this.ondata(tn(t),this.d=n||!1)},t}();function tn(t,r){if(r){for(var e=new n(t.length),i=0;i<t.length;++i)e[i]=t.charCodeAt(i);return e}if(Kt)return Kt.encode(t);var o=t.length,s=new n(t.length+(t.length>>1)),a=0,u=function(t){s[a++]=t};for(i=0;i<o;++i){if(a+5>s.length){var h=new n(a+8+(o-i<<1));h.set(s),s=h}var f=t.charCodeAt(i);f<128||r?u(f):f<2048?(u(192|f>>6),u(128|63&f)):f>55295&&f<57344?(u(240|(f=65536+((1023&f)<<10)|1023&t.charCodeAt(++i))>>18),u(128|f>>12&63),u(128|f>>6&63),u(128|63&f)):(u(224|f>>12),u(128|f>>6&63),u(128|63&f))}return C(s,0,a)}function nn(t,n){if(n){for(var r="",e=0;e<t.length;e+=16384)r+=String.fromCharCode.apply(null,t.subarray(e,e+16384));return r}if(Qt)return Qt.decode(t);var i=Wt(t),o=i.s;return(r=i.r).length&&I(8),o}_e.EncodeUTF8=_t;var rn=function(t){return 1==t?3:t<6?2:9==t?1:0},en=function(t,n){return n+30+at(t,n+26)+at(t,n+28)},on=function(t,n,r){return n?nn(t):r?r(t):nn(t,!0)},sn=function(t){return new Date(1980+(t>>25),(t>>21&15)-1,t>>16&31,t>>11&31,t>>5&63,(31&t)<<1)},an=function(t,n,r){var e=at(t,n+28),i=at(t,n+30),o=on(t.subarray(n+46,n+46+e),2048&at(t,n+8),r),s=n+46+e,a=un(t,s,i,ut(t,n+20),ut(t,n+24),ut(t,n+42)),u=a[0],h=a[1],f=a[2];return[at(t,n+10),sn(ut(t,n+12)),u,h,o,s+i+at(t,n+32),ut(t,n+38),f]},un=function(t,n,r,e,i,o){var s=4294967295==e,a=4294967295==i,u=4294967295==o,h=n+r;if(s+a+u)for(;n+4<h;n+=4+at(t,n+2))if(1==at(t,n))return[s?ht(t,n+4+8*a):e,a?ht(t,n+4):i,u?ht(t,n+4+8*(a+s)):o,1];return[e,i,o,0]},hn=function(t){var n=0;if(t)for(var r in t)n+=t[r].length+4;return n>65535&&I(9),n},fn=function(t,n,r){return Math.max(t,n,r)>4294967295?r<0?20:28:0},cn=function(t,r,e,i,o,s,a,u){var h=i.length,f=u&&u.length,c=e.extra,l=e.size;c&&c[1]&&I(9),ft(t,r,a>=0?33639248:67324752),r+=4,a>=0&&(t[r++]=20,t[r++]=e.os),t[r]=20,r+=2,t[r++]=e.flag<<1|(s<0&&8),t[r++]=o&&8,t[r++]=e.compression,t[r++]=e.compression>>8;var p=new Date(null==e.mtime?Date.now():e.mtime),v=p.getFullYear()-1980;if((v<0||v>119)&&I(10),ft(t,r,v<<25|p.getMonth()+1<<21|p.getDate()<<16|p.getHours()<<11|p.getMinutes()<<5|p.getSeconds()>>1),r+=4,s>=0){var d=fn(l,s,a);if(d){var g=new n(d-4);c=J(c||{},{1:g}),ct(g,0,l),ct(g,8,s),a>=0&&(ct(g,16,a),a=4294967295),l=s=4294967295}ft(t,r,e.crc),ft(t,r+4,s),ft(t,r+8,l)}for(var y in ft(t,r+12,h),ft(t,r+14,hn(c)),r+=16,a>=0&&(ft(t,r,f),ft(t,r+6,e.attrs),ft(t,r+10,a),r+=14),t.set(i,r),r+=h,c){var m=c[y],b=m.length;ft(t,r,+y),ft(t,r+2,b),t.set(m,r+4),r+=4+b}return f&&(t.set(u,r),r+=f),r},ln=function(t,n){return t>65535||n>4294967295?98:22},pn=function(t,n,r,e,i,o){(e>65535||o>4294967295)&&(ft(t,n,101075792),t[n+4]=44,t[n+12]=t[n+14]=45,ct(t,n+24,e),ct(t,n+32,e),ct(t,n+40,i),ct(t,n+48,o),ft(t,n+56,117853008),ct(t,n+64,n+r),t[n+72]=1,e=65535,i=o=4294967295,n+=76),ft(t,n,101010256),ft(t,n+8,e),ft(t,n+10,e),ft(t,n+12,i),ft(t,n+16,o)},vn=function(){function t(t){this.filename=t,this.c=P(),this.size=0,this.compression=0}return t.prototype.process=function(t,n){this.ondata(null,t,n)},t.prototype.push=function(t,n){this.ondata||I(5),this.c.p(t),this.size+=t.length,n&&(this.crc=this.c.d()),this.process(t,n||!1)},t}();_e.ZipPassThrough=vn;var dn=function(){function t(t,n){var r=this;n||(n={}),vn.call(this,t),this.d=new bt(n,function(t,n){r.ondata(null,t,n)}),this.compression=8,this.flag=rn(n.level)}return t.prototype.process=function(t,n){try{this.d.push(t,n)}catch(t){this.ondata(t,null,null)}},t.prototype.push=function(t,n){vn.prototype.push.call(this,t,n)},t}();_e.ZipDeflate=dn;var gn=function(){function t(t,n){var r=this;n||(n={}),vn.call(this,t),this.d=new wt(n,function(t,n,e){r.ondata(t,n,e)}),this.compression=8,this.flag=rn(n.level),this.terminate=this.d.terminate}return t.prototype.process=function(t,n){this.d.push(t,n)},t.prototype.push=function(t,n){vn.prototype.push.call(this,t,n)},t}();_e.AsyncZipDeflate=gn;var yn=function(){function t(t){this.ondata=t,this.u=[],this.d=1}return t.prototype.add=function(t){var r=this;this.ondata||I(5);try{2&this.d&&I(4+8*(1&this.d));var e=tn(t.filename),i=e.length,o=t.comment,s=o&&tn(o),a=s?s.length:0,u=i!=t.filename.length||s&&o.length!=a,h=i+hn(t.extra)+30;i>65535&&I(11),a>65535&&I(15);var f=new n(h);cn(f,0,t,e,u,-1,-1);var c=[f],l=function(){for(var t=0,n=c;t<n.length;t++)r.ondata(null,n[t],!1);c=[]},p=this.d;this.d=0;var v=this.u.length,d=J(t,{f:e,u:u,o:s,t:function(){t.terminate&&t.terminate()},r:function(){if(l(),p){var t=r.u[v+1];t?Mn(t.r):r.d=1}p=1}}),g=0;t.ondata=function(e,i,o){if(e)r.ondata(e,i,o),r.terminate();else if(g+=i.length,c.push(i),o){var s=Math.max(g,t.size)>4294967295,a=new n(s?24:16);ft(a,0,134695760),ft(a,4,t.crc),ct(a,8,g),ct(a,s?16:12,t.size),c.push(a),d.c=g,d.b=h+g+a.length,d.crc=t.crc,d.size=t.size,p&&d.r(),p=1}else p&&l()},this.u.push(d)}catch(t){this.ondata(t,null,null)}},t.prototype.end=function(){var t=this;2&this.d?this.ondata(I(4+8*(1&this.d),0,1),null,null):(this.d?this.e():this.u.push({r:function(){1&t.d&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3)},t.prototype.e=function(){for(var t=0,r=0,e=0,i=0,o=0,s=this.u;o<s.length;o++)e+=46+(f=s[o]).f.length+hn(f.extra)+fn(f.size,f.c,i)+(f.o?f.o.length:0),i+=f.b;for(var a=new n(e+ln(this.u.length,i)),u=0,h=this.u;u<h.length;u++){var f;t=cn(a,t,f=h[u],f.f,f.u,f.c,r,f.o),r+=f.b}pn(a,t,i,this.u.length,e,r),this.ondata(null,a,!0),this.d=2},t.prototype.terminate=function(){for(var t=0,n=this.u;t<n.length;t++)n[t].t();this.d=2},t}();function mn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=Object.create(null);Jt(t,"",i,r);var o=Object.keys(i),s=o.length,a=0,u=0,h=s,f=Array(s),c=[],l=function(){for(var t=0;t<c.length;++t)c[t]()},p=function(t,n){Mn(function(){e(t,n)})};Mn(function(){p=e});var v=function(){for(var t=new n(u+ln(h,a)),r=a,e=u-a,i=0;i<h;++i){var o=f[i];try{t.set(o.c,cn(t,o.o,o,o.f,o.u,o.c.length,-1)),a=cn(t,a,o,o.f,o.u,o.c.length,o.o,o.m)}catch(t){return p(t,null)}}pn(t,a,0,f.length,e,r),p(null,t)};s||v();for(var d,g=function(t){var n=o[t],r=i[n],e=r[0],g=r[1],y=P(),m=e.length;y.p(e);var b,w=tn(n),x=w.length,z=g.comment,k=z&&tn(z),M=k?k.length:0,S=0==g.level?0:8,A=function(r,e){if(r)t=h,l(),p(r,null);else{var i=e.length;f[t]=J(g,{size:m,crc:y.d(),c:e,f:w,m:k,u:x!=n.length||k&&z.length!=M,o:a,compression:S});var o=30+x+b+fn(m,i,-1)+i;u+=o+46+x+b+fn(m,i,a)+M,a+=o,--s||v()}};try{b=hn(g.extra),x>65535&&I(11),M>65535&&I(15),S?m<16e4?Mn(function(){try{A(null,zt(e,g))}catch(t){A(t,null)}}):c.push(xt(e,g,A)):A(null,e)}catch(t){A(t,null)}d=t},y=0;y<h;++y)g(y),y=d;return l}function bn(t,r){r||(r={});var e=Object.create(null),i=[];Jt(t,"",e,r);var o=0,s=0;for(var a in e){var u=e[a],h=u[0],f=u[1],c=0==f.level?0:8,l=(S=tn(a)).length,p=f.comment,v=p&&tn(p),d=v?v.length:0,g=hn(f.extra);l>65535&&I(11),d>65535&&I(15);var y=c?zt(h,f):h,m=y.length,b=P();b.p(h),i.push(J(f,{size:h.length,crc:b.d(),c:y,f:S,m:v,u:l!=a.length||v&&p.length!=d,o:o,compression:c}));var w=30+l+g+fn(h.length,m,-1)+m;s+=w+46+l+g+fn(h.length,m,o)+d,o+=w}for(var x=new n(s+ln(i.length,o)),z=o,k=s-o,M=0;M<i.length;++M){var S;x.set((S=i[M]).c,cn(x,S.o,S,S.f,S.u,S.c.length,-1)),o=cn(x,o,S,S.f,S.u,S.c.length,S.o,S.m)}return pn(x,o,0,i.length,k,z),x}_e.Zip=yn;var wn=function(){function t(){}return t.prototype.push=function(t,n){this.ondata(null,t,n)},t.compression=0,t}();_e.UnzipPassThrough=wn;var xn=function(){function t(){var t=this;this.i=new kt(function(n,r){t.ondata(null,n,r)})}return t.prototype.push=function(t,n){try{this.i.push(t,n)}catch(t){this.ondata(t,null,null)}},t.compression=8,t}();_e.UnzipInflate=xn;var zn=function(){function t(t,n){var r=this;n<32e4?this.i=new kt(function(t,n){r.ondata(null,t,n)}):(this.i=new Mt(function(t,n,e){r.ondata(t,n,e)}),this.terminate=this.i.terminate)}return t.prototype.push=function(t,n){this.i.terminate&&(t=C(t,0));try{this.i.push(t,n)}catch(t){this.ondata(t,null,null)}},t.compression=8,t}();_e.AsyncUnzipInflate=zn;var kn=function(){function t(t){this.onfile=t,this.k=[[]],this.o={0:wn},this.c=0,this.p=B}return t.prototype.push=function(t,r){var e=this;for(this.onfile||I(5),this.p||I(4);;)if(this.c>0){var i=Math.min(this.c,t.length),o=t.subarray(0,i);if(this.c-=i,this.d?this.d.push(o,!this.c):this.k[0].push(o),!(t=t.subarray(i)).length)break}else{var s=0,a=0,u=void 0,h=void 0;this.p.length?t.length?((h=new n(this.p.length+t.length)).set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,c=this.c,l=c&&this.d,p=function(){var t=ut(h,a);if(67324752==t){s=1,u=a,v.d=null,v.c=0;var n=at(h,a+6),r=at(h,a+8),i=2048&n,o=8&n,l=at(h,a+26),p=at(h,a+28);if(f>a+30+l+p){var d=[];v.k[1]=v.k[0],v.k[0]=d,s=2;var g,y=sn(ut(h,a+10)),m=ut(h,a+18),b=ut(h,a+22),w=on(h.subarray(a+30,a+=30+l),i,v.filenameDecoder),x=un(h,a,p,m,b,0),z=x[0],k=x[1];o&&(z=-1-x[3]),a+=p,v.c=z;var M={name:w,compression:r,mtime:y,start:function(){if(M.ondata||I(5),z){var t=e.o[r];t||M.ondata(I(14,"unknown compression type "+r,1),null,null),(g=z<0?new t(w):new t(w,z,k)).ondata=function(t,n,r){M.ondata(t,n,r)};for(var n=0,i=d;n<i.length;n++)g.push(i[n],!1);e.k[0]==d&&e.c?e.d=g:g.push(B,!0)}else M.ondata(null,B,!0)},terminate:function(){g&&g.terminate&&g.terminate()}};z>=0&&(M.size=z,M.originalSize=k),v.onfile(M)}return"break"}if(c){if(134695760==t)return u=a+=12+(-2==c&&8),s=3,v.c=0,"break";if(33639248==t)return u=a,s=3,v.c=0,"break"}},v=this;a<f-4&&"break"!==p();++a);if(this.p=B,c<0){var d=h.subarray(0,s?u-12-(-2==c&&8)-(134695760==ut(h,u-16)&&4):a);l?l.push(d,!!s):this.k[+(2==s)].push(d)}if(t=h.subarray(a),s<2){this.p=t;break}}r&&(this.c&&I(13),this.p=null)},t.prototype.register=function(t){this.o[t.compression]=t},t}();_e.Unzip=kn;var Mn="function"==typeof queueMicrotask?queueMicrotask:"function"==typeof setTimeout?setTimeout:function(t){t()};function Sn(t,r,e){e||(e=r,r={}),"function"!=typeof e&&I(7);var i=[],o=function(){for(var t=0;t<i.length;++t)i[t]()},s=Object.create(null),a=function(t,n){Mn(function(){e(t,n)})};Mn(function(){a=e});for(var u=t.length,h=u-22;101010256!=ut(t,h);--h)if(h<0||u-h>65558)return a(I(13,0,1),null),o;var f=at(t,h+8),c=ut(t,h+16);if(117853008==ut(t,h-20)){var l=ht(t,h-12);101075792==ut(t,l)&&(f=ut(t,l+32),c=ht(t,l+48))}if(f)for(var p,v=f,d=r&&r.filter,g=r&&r.filenameDecoder,y=function(r){var e,h=function(t,n){t?(r=v,o(),a(t,null)):(n&&(s[e]=n),--f||a(null,s))};try{var l=an(t,c,g),y=l[0],m=l[1],b=l[2],w=l[3],x=l[4],z=l[5],k=l[6],M=en(t,l[7]);e=x,((c=z)>u||M+b>u||8==y&&w>1032*b)&&I(13),!d||d({name:e,compression:y,mtime:m,attrs:k,size:b,originalSize:w})?y?8==y?w<524288||b>.8*w?Mn(function(){try{h(null,At(t.subarray(M,M+b),{out:new n(w)}))}catch(t){h(t,null)}}):i.push(St(C(t,M,M+b),{size:w,consume:!0},h)):I(14,"unknown compression type "+y):h(null,C(t,M,M+b)):h(null,null)}catch(t){h(t,null)}p=r},m=0;m<v;++m)y(m),m=p;else a(null,s);return o}function An(t,r){for(var e=Object.create(null),i=t.length,o=i-22;101010256!=ut(t,o);--o)(o<0||i-o>65558)&&I(13);var s=at(t,o+8),a=ut(t,o+16);if(117853008==ut(t,o-20)){var u=ht(t,o-12);101075792==ut(t,u)&&(s=ut(t,u+32),a=ht(t,u+48))}if(!s)return e;for(var h=r&&r.filter,f=r&&r.filenameDecoder,c=0;c<s;++c){var l=an(t,a,f),p=l[0],v=l[1],d=l[2],g=l[3],y=l[4],m=l[5],b=l[6],w=en(t,l[7]);((a=m)>i||w+d>i||8==p&&g>1032*d)&&I(13),h&&!h({name:y,compression:p,mtime:v,attrs:b,size:d,originalSize:g})||(p?8==p?e[y]=At(t.subarray(w,w+d),{out:new n(g)}):I(14,"unknown compression type "+p):e[y]=C(t,w,w+d))}return e}return _e});;
const templateActions=new Map([
 ["change\tingest([...this.files]);this.value=''",function(event){ingest([...this.files]);this.value=''}],
 ["click\tel('uploads').click()",function(event){el('uploads').click()}],
 ["click\tel('shot').click()",function(event){el('shot').click()}],
 ["click\treaderJob.stop=true;this.textContent='Terminando la página…'",function(event){readerJob.stop=true;this.textContent='Terminando la página…'}],
 ["click\twipeDesk()",function(event){wipeDesk()}],
 ["change\tel('preview').replaceChildren()",function(event){el('preview').replaceChildren()}],
 ["click\tconsult(false)",function(event){consult(false)}],
 ["click\tconsult(true)",function(event){consult(true)}],
 ["click\tbrowseNotes(false)",function(event){browseNotes(false)}],
 ["click\tbrowseNotes(true)",function(event){browseNotes(true)}],
 ["click\topenPrivacy()",function(event){openPrivacy()}],
 ["click\ts.notice=true;save();go(0)",function(event){s.notice=true;save();go(0)}],
 ["click\tel('privacy').close()",function(event){el('privacy').close()}],
 ["click\texportData()",function(event){exportData()}],
 ["click\ttoggleMetrics()",function(event){toggleMetrics()}],
 ["click\texportMetrics()",function(event){exportMetrics()}],
 ["click\ttoggleShared()",function(event){toggleShared()}],
 ["click\twipeAllData()",function(event){wipeAllData()}],
 ["click\timportData()",function(event){importData()}],
 ["change\thandleImportFile(this)",function(event){handleImportFile(this)}],
 ["click\tresolvePath()",function(event){resolvePath()}],
 ["click\ts.follow.wait=true;s.follow.day=dateLocal(3);save();go(view)",function(event){s.follow.wait=true;s.follow.day=dateLocal(3);save();go(view)}],
 ["click\tseek()",function(event){seek()}],
 ["click\tdelete s.follow;save();go(view)",function(event){delete s.follow;save();go(view)}],
 ["click\tdirectory()",function(event){directory()}],
 ["click\tgo(3)",function(event){go(3)}],
 ["click\tsaveStep()",function(event){saveStep()}],
 ["click\texitPath()",function(event){exitPath()}],
 ["click\tgo(7)",function(event){go(7)}],
 ["click\tgo(1)",function(event){go(1)}],
 ["click\tgo(2)",function(event){go(2)}],
 ["click\topenStudyQuestion()",function(event){openStudyQuestion()}],
 ["click\topenReading()",function(event){openReading()}],
 ["click\tgo(11)",function(event){go(11)}],
 ["click\tgo(7);demoNotes()",function(event){go(7);demoNotes()}],
 ["click\tprepare(2)",function(event){prepare(2)}],
 ["click\tprepare(0)",function(event){prepare(0)}],
 ["click\tprepare(1)",function(event){prepare(1)}],
 ["click\tplayBio()",function(event){playBio()}],
 ["click\texitGame()",function(event){exitGame()}],
 ["click\trevealGame()",function(event){revealGame()}],
 ["click\tcheckGame(true)",function(event){checkGame(true)}],
 ["click\tcheckGame(false)",function(event){checkGame(false)}],
 ["click\tcheckGame(this.dataset.gameChoice)",function(event){checkGame(this.dataset.gameChoice)}],
 ["click\tnextGame()",function(event){nextGame()}],
 ["click\tscheduleFromGame()",function(event){scheduleFromGame()}],
 ["input\ts.doubt=this.value;save()",function(event){s.doubt=this.value;save()}],
 ["click\thardPractice()",function(event){hardPractice()}],
 ["click\tsheet()",function(event){sheet()}],
 ["input\tdraft.goal=this.value",function(event){draft.goal=this.value}],
 ["click\tel('goal').value=draft.goal=this.textContent",function(event){el('goal').value=draft.goal=this.textContent}],
 ["click\tgo(0)",function(event){go(0)}],
 ["click\tstart()",function(event){start()}],
 ["click\tbreathe()",function(event){breathe()}],
 ["submit\tpark(event)",function(event){park(event)}],
 ["input\tthis.setCustomValidity('');s.idea=this.value;save()",function(event){this.setCustomValidity('');s.idea=this.value;save()}],
 ["input\tgain.gain.value=s.volume=Number(this.value);save()",function(event){gain.gain.value=s.volume=Number(this.value);save()}],
 ["click\tel(s.active.rest?'relax':'task').scrollIntoView()",function(event){el(s.active.rest?'relax':'task').scrollIntoView()}],
 ["click\tpause()",function(event){pause()}],
 ["click\trestartClock()",function(event){restartClock()}],
 ["click\trest(false)",function(event){rest(false)}],
 ["click\trest(true)",function(event){rest(true)}],
 ["submit\tadjustClock(event)",function(event){adjustClock(event)}],
 ["click\tgo(4)",function(event){go(4)}],
 ["click\tel('directory').close()",function(event){el('directory').close()}],
 ["input\tdirAll=false;filterDir()",function(event){dirAll=false;filterDir()}],
 ["click\tel('dirQuery').value='';sector=0;dirAll=false;filterDir();el('dirQuery').focus()",function(event){el('dirQuery').value='';sector=0;dirAll=false;filterDir();el('dirQuery').focus()}],
 ["input\tthis.setCustomValidity('');s.active.text=this.value;save()",function(event){this.setCustomValidity('');s.active.text=this.value;save()}],
 ["input\ts.active.explain=this.value;save()",function(event){s.active.explain=this.value;save()}],
 ["click\ts.active.conf=this.textContent;save();for(let b of this.parentNode.children)b.setAttribute('aria-pressed',b===this)",function(event){s.active.conf=this.textContent;save();for(let b of this.parentNode.children)b.setAttribute('aria-pressed',b===this)}],
 ["input\ts.active.reference=this.value;save()",function(event){s.active.reference=this.value;save()}],
 ["click\taddReference()",function(event){addReference()}],
 ["click\tshowQuestionSource()",function(event){showQuestionSource()}],
 ["click\ts.active.hint=!s.active.hint;s.active.usedHint||=s.active.hint;go(1);el('task').scrollIntoView()",function(event){s.active.hint=!s.active.hint;s.active.usedHint||=s.active.hint;go(1);el('task').scrollIntoView()}],
 ["click\treveal()",function(event){reveal()}],
 ["click\ts.active.skipped=!el('answer').value.trim();s.active.text=s.active.skipped?'No lo recuerdo':el('answer').value.trim();reveal()",function(event){s.active.skipped=!el('answer').value.trim();s.active.text=s.active.skipped?'No lo recuerdo':el('answer').value.trim();reveal()}],
 ["click\tgo(5)",function(event){go(5)}],
 ["input\ts.active.learn=this.value;save()",function(event){s.active.learn=this.value;save()}],
 ["input\ts.active.next=this.value;save()",function(event){s.active.next=this.value;save()}],
 ["click\tcomplete()",function(event){complete()}],
 ["change\tselectedReview=this.value===''?null:Number(this.value);go(2);el('reviewSubject').focus()",function(event){selectedReview=this.value===''?null:Number(this.value);go(2);el('reviewSubject').focus()}],
 ["click\tstartReview(false)",function(event){startReview(false)}],
 ["click\tstartReview(true)",function(event){startReview(true)}],
 ["click\tel('raw').focus()",function(event){el('raw').focus()}],
 ["click\tdemoNotes()",function(event){demoNotes()}],
 ["change\tfillMode()",function(event){fillMode()}],
 ["input\trefreshDesk()",function(event){refreshDesk()}],
 ["click\tshowReadingGuide(true)",function(event){showReadingGuide(true)}],
 ["click\tpreviewRows()",function(event){previewRows()}],
 ["click\topenReading(true)",function(event){openReading(true)}],
 ["click\tsaveReading()",function(event){saveReading()}],
 ["change\tel('suggest').textContent=hints[this.value]",function(event){el('suggest').textContent=hints[this.value]}],
 ["click\tsample()",function(event){sample()}],
 ["click\tprepareFromReading()",function(event){prepareFromReading()}],
 ["click\tshowReadingGuide()",function(event){showReadingGuide()}],
 ["click\tgo(7);switchKind(3);el('file').focus()",function(event){go(7);switchKind(3);el('file').focus()}],
 ["click\tdownloadTeacher('json')",function(event){downloadTeacher('json')}],
 ["click\tdownloadTeacher('csv')",function(event){downloadTeacher('csv')}],
 ["click\tcommitRows()",function(event){commitRows()}],
 ["click\tfinishFreeFocus()",function(event){finishFreeFocus()}],
 ["click\tresetDemo()",function(event){resetDemo()}],
 ["click\tresumePlan()",function(event){resumePlan()}],
 ["click\tel('routes').focus()",function(event){el('routes').focus()}],
 ["click\tplayOwn()",function(event){playOwn()}],
 ["click\tplayOwnFromHome()",function(event){playOwnFromHome()}],
 ["click\tgo(10)",function(event){go(10)}]
])
const actionPatterns=[
 [/^go\((\d+)\)$/,n=>{if(n>=0&&n<=11)go(n)}],
 [/^seek\((-?\d+)\)$/,n=>{if(n>=-1&&n<paths.length)seek(n)}],
 [/^prepare\((\d+)\)$/,n=>prepare(n)],
 [/^draft\.i=(\d+);draft\.goal=goals\[\d+\];chooseContext\(draft\.ctx\?\?0\)$/,n=>{if(lists[n]){draft.i=n;draft.goal=goals[n];chooseContext(draft.ctx??0)}}],
 [/^draft\.min=(\d+);go\(4\)$/,n=>{if([0,5,10,15,25,40].includes(n)){draft.min=n;go(4)}}],
 [/^s\.notes\.splice\((\d+),1\);refreshNotes\('Idea eliminada\.'\)$/,n=>{if(n<s.notes.length){s.notes.splice(n,1);refreshNotes('Idea eliminada.')}}],
 [/^sound\((\d+)\)$/,n=>{if(n<=2)sound(n)}],
 [/^chooseContext\((\d+)\)$/,n=>{if(contexts[n])chooseContext(n)}],
 [/^sector=(\d+);dirAll=false;filterDir\(\)$/,n=>{if(groupNames[n]){sector=n;dirAll=false;filterDir()}}],
 [/^dirAll=(true|false);filterDir\(\)$/,(_,value)=>{dirAll=value==='true';filterDir()}],
 [/^rate\((\d+)\)$/,n=>{if(n<=3)rate(n)}],
 [/^s\.seen\?\?=\{\};s\.seen\['(\w+)'\]=true;save\(\);this\.parentNode\.remove\(\)$/,(_,key,node)=>{if(['0','1','2','3','7','practice'].includes(key)){s.seen??={};s.seen[key]=true;save();node.parentNode.remove()}}],
 [/^switchKind\((\d+)\)$/,n=>{if(n<=3)switchKind(n)}],
 [/^chooseReading\((\d+)\)$/,n=>{if(s.materials?.[n])chooseReading(n)}],
 [/^removeReading\((\d+)\)$/,n=>{if(s.materials?.[n])removeReading(n)}],
 [/^el\('item(\d+)'\)\.hidden=true$/,n=>{const row=el('item'+n);if(row)row.hidden=true}],
 [/^selectedReview=(\d+);go\(2\)$/,n=>{if(lists[n]){selectedReview=n;go(2)}}],
 [/^if\(!s\.block\.end\|\|confirm\('¿Cambiar la duración y reiniciar el reloj\?'\)\)block\((\d+)\)$/,n=>{if([10,25,40].includes(n)&&(!s.block?.end||confirm('¿Cambiar la duración y reiniciar el reloj?')))block(n)}]
]
const markupTags=new Set('a article aside b br button circle code datalist dd details div dl dt em form g h1 h2 h3 h4 hr i input label li line ol optgroup option p path rect section select small span strong summary svg textarea ul use'.split(' '))
const markupAttrs=new Set('id class style role tabindex for type name value hidden required disabled readonly checked selected autofocus placeholder maxlength minlength min max step inputmode autocomplete multiple accept capture list label title open rows cols viewbox xmlns width height d points fill stroke stroke-width stroke-linecap stroke-linejoin stroke-dasharray stroke-dashoffset pathlength x x1 x2 y y1 y2 cx cy rx ry r transform opacity href target rel referrerpolicy'.split(' '))
function actionFor(event,code){
 const exact=templateActions.get(event+'\t'+code)
 if(exact)return exact
 if(event!=='click')return null
 for(const [pattern,run] of actionPatterns){
  const match=pattern.exec(code)
  if(match)return function(){return run(Number(match[1]),match[1],this)}
 }
 return null
}
function templateFragment(html){
 const template=document.createElement('template')
 template.innerHTML=String(html)
 for(const node of template.content.querySelectorAll('*')){
  const tag=node.localName.toLowerCase()
  if(!markupTags.has(tag)){node.remove();continue}
  for(const attr of [...node.attributes]){
   const name=attr.name.toLowerCase()
   if(/^data-on/.test(name)){if(!actionFor(name.slice(7),attr.value))node.removeAttributeNode(attr);continue}
   if(!markupAttrs.has(name)&&!name.startsWith('aria-')&&!name.startsWith('data-')){node.removeAttributeNode(attr);continue}
   if(name==='href'&&!(tag==='use'&&/^#[\w-]+$/.test(attr.value))&&!(tag==='a'&&(attr.value==='#'||secureExternalURL(attr.value)!=='#')))node.removeAttributeNode(attr)
   if(name==='style'&&/url\s*\(|expression\s*\(|@import|\\/i.test(attr.value))node.removeAttributeNode(attr)
  }
  if(tag==='a'&&node.target==='_blank'){node.rel='noopener noreferrer';node.referrerPolicy='no-referrer'}
 }
 return template.content
}
function markup(node){return {set html(value){node.replaceChildren(templateFragment(value))}}}
function insertMarkup(node,where,source){const fragment=templateFragment(source);if(where==='afterbegin')node.prepend(fragment);else node.append(fragment)}
for(const event of ['click','input','change','submit'])document.addEventListener(event,e=>{
 const attr='data-on'+event,node=e.target.closest?.('['+attr+']')
 if(!node)return
 actionFor(event,node.getAttribute(attr))?.call(node,e)
})
const readerLoads=new Map()
const readerFiles={pdf:'lectores.js',ocr:'lectores-ocr.js'}
function loadReaders(kind){
 if(readerLoads.has(kind))return readerLoads.get(kind)
 const promise=new Promise((resolve,reject)=>{
  const script=document.createElement('script'),embedded=el('embedded-reader-'+kind)
  const source=embedded?URL.createObjectURL(new Blob([embedded.textContent],{type:'text/javascript'})):null
  const cleanup=()=>{if(source)URL.revokeObjectURL(source);script.remove()}
  script.src=source||'./'+readerFiles[kind]
  script.onload=()=>{cleanup();resolve()}
  script.onerror=()=>{cleanup();readerLoads.delete(kind);reject(new Error('No se pudo cargar el lector de '+kind))}
  document.head.append(script)
 })
 readerLoads.set(kind,promise)
 return promise
}
let studyDraft=null,readerJob,pdfEngine,exampleDraft=false
const binaries=[]
function asset(i,prefix=''){return binaries[i]??=URL.createObjectURL(new Blob([prefix,Uint8Array.from(atob(i<2?globalThis.despegaPdfAssets[i]:globalThis.despegaOcrAssets[i-2]),c=>c.charCodeAt(0))],{type:i===5?'application/octet-stream':'text/javascript'}))}
function desk(){return '<div class="drop" id="dropbox"><p>PDF, Word, PowerPoint, texto o imagen</p><input hidden multiple id="uploads" type="file" accept=".pdf,.docx,.pptx,.txt,.md,.jpg,.jpeg,.png,.webp" data-onchange="ingest([...this.files]);this.value=\'\'"><button class="primary" data-onclick="el(\'uploads\').click()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-upload" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 3v12" /> <path d="m17 8-5-5-5 5" /> <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /> </svg>  Subir archivo</button> <button class="soft" data-onclick="el(\'shot\').click()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-camera" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z" /> <circle cx="12" cy="13" r="3" /> </svg>  Foto</button><input hidden id="shot" type="file" capture="environment" accept="image/*" data-onchange="ingest([...this.files]);this.value=\'\'"><details><summary>Páginas y límites</summary><label for="firstPg">Leer PDF desde la página</label><input type="number" id="firstPg" min="1" value="1"><label for="nPg">Cantidad de páginas (1 a 10)</label><input type="number" id="nPg" min="1" max="10" value="10"><label><input style="width:auto" type="checkbox" id="forceOCR"> Leer como imagen aunque tenga texto</label><p>Hasta 40 MB por PDF, 12 MB por imagen o documento y 1 MB de texto. Divide archivos mayores por capítulos. Para manuscritos, verifica cada palabra.</p></details><div role="status" id="logFiles"></div><button hidden id="cancelRead" data-onclick="readerJob.stop=true;this.textContent=\'Terminando la página…\'">Detener lectura</button></div>'}
function coach(){return '<div class="study"><div class="spread"><small id="chars"></small><button data-onclick="wipeDesk()">Limpiar texto</button></div><label hidden id="batchLabel" for="batch">Elige las ideas para practicar</label><select hidden id="batch" data-onchange="el(\'preview\').replaceChildren()"></select><details id="askPanel"><summary><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-sparkles" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /> <path d="M20 2v4" /> <path d="M22 4h-4" /> <circle cx="4" cy="20" r="2" /> </svg>  Buscar una respuesta en mis apuntes</summary><label for="askNotes">¿Qué quieres entender?</label><input id="askNotes" maxlength="350" placeholder="¿Qué distingue una entrevista estructurada de una semiestructurada?"><div class="row wrap"><button class="soft" data-onclick="consult(false)">Buscar en mis notas</button>'+(aiLocal?'<button class="soft" data-onclick="consult(true)">Preguntar a la IA local</button>':'')+'</div><small>'+(aiLocal?'La IA local recibe tu pregunta y hasta tres fragmentos y los envía a Ollama en tu equipo. No se envían a Despega. Comprueba su respuesta.':'Si aún no tienes apuntes, puedes buscar fuentes académicas abajo.')+'</small><div role="status" id="answerNotes"></div></details><details id="sourcesPanel"><summary><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>  Investigar en la web</summary><label for="webTerm">Escribe solo lo que quieras compartir con el buscador</label><input id="webTerm" maxlength="300" placeholder="&quot;células procariotas&quot; site:edu.co"><div class="row wrap"><button class="soft" data-onclick="browseNotes(false)">Google ↗</button><button class="soft" data-onclick="browseNotes(true)">Google Académico ↗</button></div><p>Usa comillas para una frase exacta, site:edu.co para universidades colombianas o filetype:pdf para documentos. Revisa autor, fecha y referencias. Contrasta con otra fuente y anota de dónde salió cada idea.</p></details></div>'}
function rememberDesk(){
 draftQuestion=el('askNotes')?.value||''
 if(readerJob)readerJob.stop=true
 const ids=['subject','mode','raw','qmanual','amanual','pmanual','fmanual','exit1','exit2']
 studyDraft={fields:Object.fromEntries(ids.map(id=>[id,el(id)?.value||''])),log:el('logFiles')?.textContent||'',method,preview:[]}
 if(el('item0')&&staged.length){
  studyDraft.preview=staged.map((item,i)=>({...readFields(i),hidden:el('item'+i).hidden}))
 }
}
function bindDesk(){
 const saved=studyDraft
 for(const [id,value] of Object.entries(saved?.fields||{}))if(el(id))el(id).value=value
 el('mode').dispatchEvent(new Event('change',{bubbles:true}))
 el('askNotes').value=draftQuestion
 el('logFiles').textContent=saved?.log||''
 switchKind(saved?.method||0)
 refreshDesk()
 if(saved?.preview.length){staged=saved.preview;renderPreview(false)}
 let d=el('dropbox');d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();ingest([...e.dataTransfer.files])}
}
function wipeDesk(){if(!el('raw').value||confirm('¿Borrar el borrador de esta pantalla?')){if(exampleDraft&&/^Ejemplo\s*·/i.test(el('subject').value))el('subject').value='';exampleDraft=false;el('exampleLabel').hidden=true;el('raw').value=el('logFiles').textContent='';refreshDesk()}}
function ideasFor(v,m){let seen=new Set();return extract(v,m).filter(x=>{let k=JSON.stringify(x).toLowerCase();return !seen.has(k)&&seen.add(k)})}
function refreshDesk(){if(el('readingGuide'))el('readingGuide').replaceChildren();
 markup(el('preview')).html=el('answerNotes').textContent=''
 let v=el('raw').value,n=ideasFor(v,0).length,b=el('batch')
 el('chars').textContent=v.length.toLocaleString('es-CO')+' / 90.000 caracteres · '+n+' ideas sin duplicados exactos'
 markup(b).html='';b.hidden=el('batchLabel').hidden=n<=20
 for(let i=0;i<n;i+=20)b.add(new Option('Ideas '+(i+1)+' a '+Math.min(n,i+20)+' de '+n,i))
}
function blockStart(){return Number(el('batch').value)}
document.addEventListener('paste',e=>{
 if(!el('raw')||el('kind0').hidden)return
 let f=[...e.clipboardData.files]
 if(f.length){e.preventDefault();ingest(f)}
 else if(e.target===el('raw')){let a=e.target;if(e.clipboardData.getData('text/plain').length+a.value.length-a.selectionEnd+a.selectionStart>90000){e.preventDefault();el('logFiles').textContent='Pega menos de 90.000 caracteres en total. Divide el texto por temas.'}}
})
function browseNotes(sc){let q=el('webTerm');if(!q.value.trim())return q.focus();window.open((sc?'https://scholar.google.com/scholar?q=':'https://www.google.com/search?q=')+encodeURIComponent(q.value.trim()),'_blank','noopener,noreferrer')}
async function consult(ai){
 let q=el('askNotes').value.trim(),out=el('answerNotes')
 if(!q){out.textContent='Escribe tu pregunta para buscarla.';el('askNotes').focus();return}
 if(!el('raw').value.trim()){out.textContent='Pega tus apuntes o busca una fuente académica.';el('sourcesPanel').open=true;el('webTerm').value=q.slice(0,300);return}
 const words=x=>x.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>!('que cual como son una los las por con del entre hay para diferencia diferencias explica explicar tienen puedo sobre'.split(' ').includes(w))&&w.length>2).map(w=>w.replace(/([aeiou])s$/,'$1'))||[]
 let keys=[...new Set(words(q))]
 let seen=new Set(),hits=el('raw').value.split(/\n+|(?<=[.!?])\s+/).map((v,i)=>{let bag=new Set(words(v));return {v,i,n:keys.filter(k=>bag.has(k)).length}}).filter(r=>r.n&&!seen.has(r.v)&&seen.add(r.v)).sort((a,b)=>b.n-a.n).slice(0,3).map(r=>'['+(r.i+1)+'] '+r.v.slice(0,700))
 if(!hits.length){out.textContent='Añade apuntes y pregunta usando un concepto del texto. No encontré coincidencias.';return}
 let refs='Fragmentos de tus apuntes con palabras de la consulta. Verifica si realmente responden la pregunta.\n'+hits.join('\n')
 if(!ai){out.textContent=refs+'\n\nSin mirar, responde con tus palabras y señala qué fragmento respalda tu explicación.';return}
 out.textContent='Consultando…'
 try{if(location.hostname!=='127.0.0.1'||location.port!=='4217')throw Error()
 let r=await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({q,hits}),signal:AbortSignal.timeout(120000)})
 if(!r.ok)throw Error()
 out.textContent=(await r.json()).answer+'\n\n'+refs
 }catch{out.textContent='IA no disponible. Abre Despega desde el servidor local con Ollama activo. Puedes seguir con tus notas.\n'+refs}
}

async function readImage(source,j){
 await loadReaders('ocr')
 if(!window.Tesseract)await new Promise((ok,no)=>{let script=document.createElement('script');script.onload=ok;script.onerror=no;script.src=asset(2);document.head.append(script)})
 let workerPath=asset(3,atob(globalThis.despegaOcrAssets[2])+'\n;const nativeFetch=self.fetch.bind(self);self.fetch=async(url,opt)=>String(url).startsWith("data:")?nativeFetch(url,opt):new Response(Uint8Array.from(atob("'+globalThis.despegaOcrAssets[3]+'"),c=>c.charCodeAt(0)));\n')
 j.worker??=await Tesseract.createWorker('spa',1,{workerPath,workerBlobURL:false,corePath:'embedded.js',langPath:'https://local.invalid',cacheMethod:'none'})
 let data=(await j.worker.recognize(source)).data
 return data.text.replace(/\s*\n\s*/g,' ').trim()
}
function officeNotes(data,ext){
 let sum=0,all=fflate.unzipSync(data,{filter:f=>{
 if(!(ext==='docx'?/^word\/document\.xml$/:/^ppt\/slides\/slide\d+\.xml$/).test(f.name))return false
 if((sum+=f.originalSize)>8000000||f.originalSize>4000000)throw Error()
 return true}})
 return Object.keys(all).sort((a,b)=>a.localeCompare(b,'en',{numeric:true})).map(k=>{
 let doc=new DOMParser().parseFromString(new TextDecoder().decode(all[k]),'application/xml')
 return Array.from(doc.getElementsByTagNameNS('*','p'),p=>p.textContent.trim()).join('\n')
 }).join('\n')
}
async function ingest(files){
 let log=el('logFiles'),a=el('raw'),btn=el('cancelRead')
 if(readerJob||!files.length)return
 if(files.length>8){log.textContent='Selecciona hasta 8 archivos por tanda.';return}
 let j=readerJob={},start=Math.max(1,Math.floor(+el('firstPg').value)),count=Math.min(10,Math.max(1,Math.floor(+el('nPg').value))),force=el('forceOCR').checked
 btn.hidden=false;btn.textContent='Detener lectura'
 try{for(let f of files){
 if(j.stop)break
 let ext=f.name.split('.').pop().toLowerCase(),before=log.textContent+'\n'+f.name+' · ',report=m=>log.textContent=before+m
 let append=t=>{if(j.stop||!t.trim())return false
 if(a.value.length+t.length+1>90000)throw 'Sin espacio para este fragmento. Guarda tus retos y empieza otro bloque.'
 a.value+=(a.value?'\n':'')+t.trim();refreshDesk();return true}
 try{
 if(f.size>1000000*(ext==='pdf'?40:['txt','md'].includes(ext)?1:12))throw 'Archivo demasiado grande. Divide por capítulos o recorta la foto.'
 report('Leyendo…')
 if(ext==='pdf'){
 await loadReaders('pdf');
 pdfEngine??=await import(asset(0));pdfEngine.GlobalWorkerOptions.workerSrc=asset(1)
 let task=pdfEngine.getDocument({data:new Uint8Array(await f.arrayBuffer()),useSystemFonts:true,isEvalSupported:false,maxImageSize:24000000})
 try{
 let doc=await task.promise,end=Math.min(doc.numPages,start+count-1),empty=[],scans=[]
 if(start>end)throw 'Solo hay '+doc.numPages+' páginas. Ajusta la página inicial.'
 for(let i=start;i<=end&&!j.stop;i++){
 report('Página '+i+' de '+doc.numPages)
 let page=await doc.getPage(i),v=force?'':(await page.getTextContent()).items.map(x=>x.str).join(' ').replace(/\s+/g,' ').trim()
 if(!v||v.length<15){
 report('Reconociendo imagen · página '+i)
 let c=document.createElement('canvas'),view=page.getViewport({scale:1}),vp=page.getViewport({scale:1900/Math.max(view.width,view.height)})
 c.width=vp.width;c.height=vp.height;await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise
 v=await readImage(c,j)||v;scans.push(i);c.width=0
 }
 if(!append(v))empty.push(i);page.cleanup()
 }
 report('Páginas '+start+'–'+end+' de '+doc.numPages+(scans.length?' · revisa OCR '+scans:'')+(empty.length?' · sin texto '+empty:'')+(end<doc.numPages?' · continúa desde '+(end+1)+' en Páginas y límites.':''))
 }finally{await task.destroy()}
 }else{
 let v,photo=/^image\/(png|jpeg|webp)$/.test(f.type)||['png','jpg','jpeg','webp'].includes(ext)
 if(photo){
 let img=await createImageBitmap(f)
 try{let c=document.createElement('canvas'),scale=Math.min(1,2000/Math.max(img.width,img.height))
 c.width=img.width*scale;c.height=img.height*scale;c.getContext('2d').drawImage(img,0,0,c.width,c.height)
 report('Leyendo imagen…');v=await readImage(c,j)}finally{img.close()}
 }else if(['txt','md'].includes(ext))v=await f.text()
 else if(['docx','pptx'].includes(ext))v=officeNotes(new Uint8Array(await f.arrayBuffer()),ext)
 else throw 'Formato no compatible. Exporta a PDF o JPG.'
 report(append(v)?photo?'Revisa el texto reconocido.':'Texto añadido.':'Sin texto. Prueba una imagen más clara o exporta a PDF.')
 }
 }catch(e){console.warn(String(e));report(typeof e==='string'&&e.length<110?e:'No se completó la lectura. Revisa el formato, la protección y el tamaño.')}
 }}finally{if(j.stop)log.textContent+='\nLectura detenida. Verifica el texto parcial.';btn.hidden=true;readerJob=null;j.worker?.terminate()}
}


const lists=Object.values(BANCO_EJERCICIOS)
;[['Si un precio de $80.000 baja 25 %, ¿cuánto cuesta ahora?','El descuento es una cuarta parte.','Cuesta $60.000. Resta $20.000 al precio inicial.'],['¿Cómo compruebas si dos razones son equivalentes?','Prueba con 2/3 y 4/6.','Compara sus productos cruzados. Por ejemplo, 2 × 6 = 3 × 4.'],['¿Cómo distingues la tesis de un ejemplo?','Piensa en qué se defiende y con qué se apoya.','La tesis es la postura central. Un ejemplo la ilustra o la apoya.'],['¿Cómo verificas si entendiste un párrafo?','Cierra el texto e intenta reconstruirlo.','Explícalo con tus palabras y contrasta las ideas con el original.']].forEach(([pregunta,pista,explicacion],i)=>lists[i>>1].push({id:'base'+i,pregunta,pista,explicacion}))
const names=['Razonamiento cuantitativo','Lectura crítica'],goals=['Resolver tres problemas y explicar mis cálculos','Identificar las ideas clave en tres textos'],all=lists.flat(),key='despega.atenea.1',scheduler=FSRS.fsrs(),el=id=>document.getElementById(id),main=document.querySelector('main'),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;').replaceAll('`','&#96;'),stamp=x=>new Date(x).toLocaleString('es-CO',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}),fresh=()=>({cards:{},history:[],notes:[],retry:[],routes:[],confLog:[]}),aiLocal=location.hostname==='127.0.0.1'&&location.port==='4217',sharedKey='despega.shared'
let s=fresh(),view=0,draft,audio,options,shared=false,storageWarn='',firstRender=true
let expectedData=null,expectedMode=null,storageConflict=false,writerMode='starting',releaseWriter=null
function plainObject(v){return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}
function asArray(v){return Array.isArray(v)?v:[]}
function minutes(v,fallback){const n=Number(v);return Number.isInteger(n)&&n>=0&&n<=180?n:fallback}
function milliseconds(v,fallback){const n=Number(v);return Number.isSafeInteger(n)&&n>=0?n:fallback}
function readState(){
 let raw=null
 try{raw=sessionStorage.getItem(key)}catch{}
 if(!raw&&!shared)raw=expectedData
 if(!raw)return fresh()
 let v
 try{v=JSON.parse(raw)}catch{storageWarn='No pudimos leer tus datos. El original se conserva. Usa Privacidad si quieres borrarlo y empezar de nuevo.';return fresh()}
 if(!v||typeof v!=='object'||Array.isArray(v)){storageWarn='El formato de tus datos no es válido. El original se conserva. Usa Privacidad si quieres borrarlo.';return fresh()}
 v.cards=plainObject(v.cards);v.attempts=plainObject(v.attempts);v.hard=plainObject(v.hard);v.wins=plainObject(v.wins);v.tips=plainObject(v.tips);v.seen=plainObject(v.seen);v.refs=plainObject(v.refs)
 for(let id of Object.keys(v.cards)){let c=v.cards[id];if(!c||typeof c!=='object'||!c.due||Number.isNaN(+new Date(c.due))||!['stability','difficulty','scheduled_days','reps','lapses','state'].every(k=>Number.isFinite(c[k]))||(c.last_review&&!Number.isFinite(+new Date(c.last_review))))delete v.cards[id]}
 if(typeof v.follow?.day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v.follow.day))delete v.follow
 v.volume=typeof v.volume==='number'&&Number.isFinite(v.volume)?Math.min(.6,Math.max(0,v.volume)):.22
 v.freeHistory=asArray(v.freeHistory).filter(item=>Number.isFinite(item?.date)&&Number.isFinite(item?.elapsed)&&item.elapsed>0).slice(0,100)
 v.history=asArray(v.history).filter(h=>h&&typeof h==='object'&&!Array.isArray(h)).map(h=>({...h,results:asArray(h.results)}))
 v.notes=asArray(v.notes).filter(x=>typeof x==='string');v.materials=asArray(v.materials).filter(x=>typeof x?.name==='string'&&typeof x.text==='string').slice(0,20)
 v.retry=asArray(v.retry).filter(x=>typeof x==='string')
 v.confLog=asArray(v.confLog).filter(x=>x&&typeof x==='object'&&!Array.isArray(x)&&['Baja','Media','Alta'].includes(x.conf)&&typeof x.ok==='boolean').map(x=>({id:String(x.id||''),conf:x.conf,ok:x.ok,date:+x.date||0})).slice(-300)
 v.routes=asArray(v.routes).filter(r=>r&&typeof r==='object'&&typeof r.name==='string'&&Array.isArray(r.rows)).map(r=>({...r,rows:r.rows.filter(x=>x&&typeof x==='object'&&typeof x.pregunta==='string').map(x=>({...x,pista:typeof x.pista==='string'?x.pista:'',explicacion:typeof x.explicacion==='string'?x.explicacion:''}))}))
 if(v.active&&typeof v.active==='object'&&!Array.isArray(v.active)&&Array.isArray(v.active.ids)&&Number.isFinite(+v.active.index)){
  v.active.ids=v.active.ids.filter(x=>typeof x==='string')
  v.active.index=Math.max(0,Math.min(Math.trunc(+v.active.index),v.active.ids.length))
  v.active.i=Number.isFinite(+v.active.i)?+v.active.i:0
  v.active.goal=typeof v.active.goal==='string'?v.active.goal:goals[v.active.i]||''
  v.active.min=minutes(v.active.min,0)
  v.active.left=milliseconds(v.active.left,0)
  v.active.end=milliseconds(v.active.end,0)
  v.active.text=typeof v.active.text==='string'?v.active.text:''
  if(typeof v.active.next!=='string')delete v.active.next
  v.active.results=asArray(v.active.results).filter(x=>x&&typeof x==='object')
 }else delete v.active
 if(v.block&&typeof v.block==='object'&&!Array.isArray(v.block)){
  v.block.min=minutes(v.block.min,25)||25
  v.block.left=milliseconds(v.block.left,v.block.min*60000)
  v.block.end=milliseconds(v.block.end,0)
  v.block.ids=Array.isArray(v.block.ids)?v.block.ids:[]
  v.block.index=Number.isFinite(+v.block.index)?+v.block.index:0
  v.block.free=!!v.block.free
 }else delete v.block
 return v
}
let storageMode='memory'
function flagStorageConflict(){
 storageConflict=true;storageMode='memory'
 el('warn').textContent='Otra pestaña cambió tus datos o la privacidad. Recarga antes de continuar. Los cambios de esta pestaña quedan solo en memoria.'
}
function canWrite(){
 if(storageConflict||storageWarn||!['exclusive','session'].includes(writerMode))return false
 if(writerMode==='session')return true
 try{
  if(localStorage.getItem(key)!==expectedData||localStorage.getItem(sharedKey)!==expectedMode){
   flagStorageConflict();return false
  }
 }catch{}
 return true
}
window.addEventListener('storage',event=>{
 if(writerMode==='exclusive'&&(event.key===key||event.key===sharedKey||event.key===null)&&event.storageArea===localStorage)flagStorageConflict()
})
function save(){
 if(!canWrite())return false
 try{
  const data=JSON.stringify(s)
  if(shared||writerMode==='session'){sessionStorage.setItem(key,data);storageMode='session'}
  else{
   if(data!==expectedData){localStorage.setItem(key,data);expectedData=data}
   storageMode='persistent'
   try{sessionStorage.removeItem(key)}catch{}
  }
  if(writerMode==='exclusive')el('warn').textContent='';return true
 }catch{
  try{
   sessionStorage.setItem(key,JSON.stringify(s));storageMode='session'
   el('warn').textContent='No se pudo guardar en este equipo. El avance dura mientras esta pestaña esté abierta.'
   return true
  }catch{
   storageMode='memory'
   el('warn').textContent='Almacenamiento bloqueado. El avance solo dura mientras esta página esté abierta.'
   return false
  }
 }
}
function wipeAllData(silent=false){
 if(!['exclusive','session'].includes(writerMode))return false
 if(!silent&&!confirm('¿Borrar todos tus datos de Despega en este navegador? Incluye materias, apuntes, respuestas, dudas, notas, sesiones, repasos y preferencias. Esta acción no se puede deshacer.'))return false
 clearOwnStorage()
 studyDraft=null;exampleDraft=false;draftQuestion='';reading=null;if(el('raw'))el('raw').value='';s=fresh();shared=false;storageWarn='';storageConflict=false;try{el('privacy')?.close()}catch{}
 migrate();hydrate();go(0)
 clearOwnStorage()
 if(el('warn'))el('warn').textContent='Se reinició la demo. Si el navegador bloqueó el almacenamiento, verifica el borrado en su configuración.'
 updatePrivacyBar()
 return true
}
function clearOwnStorage(){
 if(writerMode==='exclusive')try{localStorage.removeItem(key);expectedData=null;localStorage.removeItem(sharedKey);expectedMode=null}catch{}
 try{sessionStorage.removeItem(key)}catch{}
}
function resetDemo(){return wipeAllData()}
const due=q=>s.cards[q.id]?+new Date(s.cards[q.id].due):q.scheduled||0,isRetry=q=>!!s.retry?.includes(q.id),isDue=q=>!!s.cards[q.id]&&due(q)<=Date.now(),isNew=q=>!s.cards[q.id]&&(!q.scheduled||q.scheduled<=Date.now()),ready=()=>all.filter(q=>isRetry(q)||isDue(q)||isNew(q)).sort((a,b)=>(isRetry(a)?0:isDue(a)?1:2)-(isRetry(b)?0:isDue(b)?1:2)||due(a)-due(b)),readyDue=()=>ready().filter(q=>isRetry(q)||isDue(q)),readyNew=()=>ready().filter(q=>isNew(q)&&!isRetry(q)),amount=i=>lists[i].filter(q=>s.cards[q.id]).length,bar=(v,max,label)=>`<div class="line" role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${max||0}" aria-valuenow="${Math.min(v,max||0)}" aria-valuetext="${v} de ${max}"><div aria-hidden="true" style="width:${max?v*100/max:0}%"></div></div>`
function go(n){if(view===1&&n!==1)pauseStudyClock();selectTips(n);view=n; if(el('raw'))rememberDesk();if(n!==1)stopSound();if(!firstRender)save()
markup(document.querySelector('nav')).html=['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-house" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /> <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /> </svg>  Inicio','<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-timer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <line x1="10" x2="14" y1="2" y2="2" /> <line x1="12" x2="15" y1="14" y2="11" /> <circle cx="12" cy="14" r="8" /> </svg>  Focus','<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-layers" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /> <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /> <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" /> </svg>  Repaso','<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-chart-no-axes-column" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 21v-6" /> <path d="M12 21V3" /> <path d="M19 21V9" /> </svg>  Avance','<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg>  Estudiar'].map((t,i)=>({t,i})).sort((a,b)=>[0,2,3,4,1][a.i]-[0,2,3,4,1][b.i]).map(({t,i})=>`<button data-onclick="go(${i===4?7:i})" ${(i===4?7:i)===(n===8?(game?.back===2?2:0):n===10?7:n)?'class="on" aria-current="page"':''}>${t}</button>`).join('')
markup(main).html=[dashboard,focusPage,review,progress,setup,finish,breathing,creator,gamePage,assistance,readingPage,orientation][n]();if(n===7)bindDesk();syncClock();markExternalLinks();focusHeading();scrollTo(0,0)}
function focusHeading(){if(firstRender){firstRender=false;return}let seen=h=>!h.closest('[hidden]')&&h.getClientRects().length>0&&getComputedStyle(h).visibility!=='hidden',h=[...main.querySelectorAll('h1')].find(seen)||[...main.querySelectorAll('h2')].find(seen);if(h){h.setAttribute('tabindex','-1');try{h.focus({preventScroll:true})}catch{h.focus()}}else try{main.focus({preventScroll:true})}catch{main.focus()}}
function markExternalLinks(root=document){root.querySelectorAll('a[target="_blank"]').forEach(a=>{if(a.querySelector('.newTabNote'))return;insertMarkup(a,'beforeend','<span class="sr-only newTabNote"> (abre en una pestaña nueva)</span>')})}
function updatePrivacyBar(){let b=el('privacyBar');if(!b)return;b.hidden=!shared;markup(b).html=shared?'<span><strong>Modo equipo compartido.</strong> Tus datos se guardan solo en esta pestaña y se borran al cerrarla; si el navegador restaura la sesión, podrían conservarse.</span><button class="soft" data-onclick="openPrivacy()">Privacidad</button>':''}
function privacyNotice(){if(s.notice)return '';return `<section class="privacyNotice" aria-labelledby="privacyNoticeTitle"><div><strong id="privacyNoticeTitle">Tus datos quedan en este navegador</strong><p>Puedes borrar el material y el progreso desde Privacidad.</p></div><div class="row wrap"><button class="soft" data-onclick="openPrivacy()">Ver privacidad</button><button data-onclick="s.notice=true;save();go(0)">Entendido</button></div></section>`}
function openAccessibleDialog(dialog,initial){
 if(dialog.open)return
 const opener=document.activeElement
 const tabStops='a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),summary,[tabindex="0"]'
 const trap=event=>{
  if(event.key!=='Tab')return
  const available=[...dialog.querySelectorAll(tabStops)].filter(node=>node.tabIndex>=0&&node.getClientRects().length&&getComputedStyle(node).visibility!=='hidden')
  const current=available.indexOf(document.activeElement)
  if(!available.length){event.preventDefault();return}
  if(event.shiftKey&&current<=0){event.preventDefault();available.at(-1).focus()}
  else if(!event.shiftKey&&current===available.length-1){event.preventDefault();available[0].focus()}
 }
 dialog.addEventListener('keydown',trap)
 dialog.addEventListener('close',()=>{
  dialog.removeEventListener('keydown',trap)
  if(opener?.isConnected)opener.focus()
  else focusHeading()
 },{once:true})
 dialog.showModal()
 initial?.focus({preventScroll:true})
}
function openPrivacy(){const d=el('privacy');if(!d)return;paintPrivacy();openAccessibleDialog(d,el('privacyTitle'))}
function paintPrivacy(){
 let d=el('privacy');if(!d)return
 const current=d.contains(document.activeElement)?document.activeElement.getAttribute('data-onclick'):null
 let cards=Object.keys(s.cards||{}).length,notes=(s.notes||[]).length,sessions=(s.history||[]).length,routes=(s.routes||[]).length
 markup(d).html=`<div class="dirHead"><div class="spread"><span class="tag">Privacidad · Datos locales</span><button class="icon soft" aria-label="Cerrar privacidad" data-onclick="el('privacy').close()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg> </button></div><h2 id="privacyTitle">Tus datos y este navegador</h2></div>
 <div class="dirBody privacyBody">
 <p><strong>No hay cuenta ni servidor remoto de Despega.</strong> Lo que escribes se guarda en el almacenamiento de este navegador. Si compartes el equipo, otra persona que abra este navegador podría verlo.</p>
 <div class="note"><strong>En esta copia:</strong> ${cards} ${cards===1?'reto valorado':'retos valorados'} · ${sessions} ${sessions===1?'sesión cerrada':'sesiones cerradas'} · ${notes} ${notes===1?'idea':'ideas'} · ${routes} ${routes===1?'materia':'materias'}. <button class="soft" data-onclick="exportData()">Descargar copia</button></div>
 <div class="note"><strong>Restaurar una copia</strong><p>Importa un archivo <code>.json</code> que exportaste desde Despega. Reemplaza los datos actuales de este navegador.</p><button class="soft" data-onclick="importData()">Importar paquete</button><input type="file" id="importFile" accept=".json,application/json" hidden data-onchange="handleImportFile(this)"><div id="importMsg" role="status" hidden></div></div>
 <details open><summary>Qué se guarda y para qué</summary><ul><li>Materias, preguntas, explicaciones y apuntes que eliges guardar.</li><li>Respuestas, intentos, confianza, dudas y notas.</li><li>Tu marca de confianza previa y tu valoración de cada pregunta, para compararlas en Avance.</li><li>Valoraciones y fechas de repaso calculadas con FSRS.</li><li>Seguimiento de una fecha y un estado general.</li><li>Preferencias de esta demo, como el aviso leído.</li></ul><p>La finalidad es mostrarte tu avance y programar repasos. Esta copia no usa los datos para publicidad ni los envía a un servidor de Despega.</p><p>El borrador se pierde al recargar. Puedes conservarlo con «Guardar apuntes».</p></details>
 <details><summary>Dónde se guarda y cuánto dura</summary><p>En <code>localStorage</code>, bajo la clave <code>${esc(key)}</code>, hasta que borres los datos del navegador o uses el botón de borrado. No hay cifrado: el almacenamiento local no protege el contenido de otra persona con acceso al mismo perfil.</p><p>${shared?'<strong>Modo equipo compartido activo:</strong> los datos se guardan en <code>sessionStorage</code> y se borran al cerrar la pestaña; si el navegador restaura la sesión, podrían conservarse. Si dejas la pestaña abierta, la siguiente persona podría verlos.':'Si usas un equipo compartido, activa el modo equipo compartido o borra los datos al terminar.'}</p></details>
 <details><summary>Tutor de estudio e IA</summary><p>La búsqueda en tus notas ocurre en esta página. ${aiLocal?'Esta copia está abierta en el servidor local: el botón de IA envía tu pregunta y hasta tres fragmentos a Ollama en tu equipo. No se envían a Despega.':'El botón de IA local solo funciona si abres esta copia desde <code>127.0.0.1:4217</code> con Ollama activo. En esta copia publicada no se envía nada a un servidor de IA.'}</p><p>Si abres Google, Google Académico, PubMed u otro portal, ese sitio recibe la búsqueda o la página que visites según sus propias políticas. Cuando abres la edición web desde GitHub Pages, el alojamiento registra tu dirección IP por seguridad.</p></details>
 <details><summary>Otras páginas del proyecto</summary><p>Si abres la matriz de cobertura en el mismo navegador, puede guardar datos bajo otra clave <code>despega.*</code>. El borrado de Despega se limita a los datos y preferencias de esta aplicación. No incluye datos que hayas enviado a Google, PubMed u otros sitios.</p></details>
 <div class="note"><strong>Conteos de práctica opcionales</strong><p>Guarda solo totales de intentos, pistas y autoevaluación en este navegador. Puedes exportarlos por separado. Desactivar elimina esos totales.</p><button class="soft" aria-pressed="${s.practiceMetrics===true}" data-onclick="toggleMetrics()">${s.practiceMetrics===true?'Desactivar y borrar conteos':'Activar conteos'}</button> ${s.practiceMetrics===true?'<button class="soft" data-onclick="exportMetrics()">Exportar solo conteos</button>':''}</div><div class="privacyActions"><button class="soft" aria-pressed="${shared}" data-onclick="toggleShared()">${shared?'Desactivar modo equipo compartido':'Activar modo equipo compartido'}</button><button class="soft" data-onclick="exportData()">Descargar mis datos</button><button class="danger" data-onclick="wipeAllData()">Borrar todos mis datos</button></div>
 <p><small>Responsable de esta demo: el equipo del proyecto. En un piloto, la institución debe definir responsable, base legal, retención y canal de derechos (Ley 1581 de 2012, Colombia). Esta demo no sustituye ese aviso.</small></p>
 <button class="primary" data-onclick="el('privacy').close()">Cerrar</button>
 </div>`
 markExternalLinks(d)
 el('privacyTitle').tabIndex=-1
 if(current){const replacement=[...d.querySelectorAll('[data-onclick]')].find(node=>node.getAttribute('data-onclick')===current);(replacement||el('privacyTitle')).focus({preventScroll:true})}
}
function toggleShared(){
 if(writerMode==='session'){el('warn').textContent='Este navegador permite guardar en esta pestaña. El cambio de modo requiere guardado exclusivo.';return}
 if(!canWrite())return
 let next=!shared
 if(next&&!confirm('Activar el modo equipo compartido: tus datos actuales pasarán a esta pestaña y se borrarán al cerrarla (salvo que el navegador restaure la sesión). ¿Continuar?'))return
 try{
  const data=JSON.stringify(s)
  if(next){sessionStorage.setItem(key,data);localStorage.setItem(sharedKey,'1');expectedMode='1';localStorage.removeItem(key);expectedData=null}
  else{localStorage.setItem(key,data);expectedData=data;localStorage.removeItem(sharedKey);expectedMode=null;sessionStorage.removeItem(key)}
  shared=next;storageMode=next?'session':'persistent'
 }catch{el('warn').textContent='No se pudo completar el cambio de modo. Verifica el almacenamiento antes de cerrar la pestaña.'}
 updatePrivacyBar();paintPrivacy()
}
const metricNames=['valoraciones','conIntento','sinRecuerdo','conPista','confianzaAlta','altaConDificultad']
function toggleMetrics(){
 if(s.practiceMetrics===true){delete s.practiceMetrics;delete s.practiceCounts}
 else{s.practiceMetrics=true;s.practiceCounts={}}
 save();paintPrivacy()
}
function recordPractice(a,grade){
 if(s.practiceMetrics!==true)return
 const counts=s.practiceCounts=plainObject(s.practiceCounts)
 const flags=[true,!a.skipped&&Boolean(a.text?.trim()),Boolean(a.skipped),Boolean(a.usedHint||a.hint),a.conf==='Alta',a.conf==='Alta'&&grade<2]
 for(const [i,name] of metricNames.entries())if(flags[i])counts[name]=(Number(counts[name])||0)+1
}
function exportMetrics(){
 if(s.practiceMetrics!==true)return
 const counts=Object.fromEntries(metricNames.map(name=>[name,Number(s.practiceCounts?.[name])||0]))
 const url=URL.createObjectURL(new Blob([JSON.stringify(counts,null,2)],{type:'application/json'}))
 const link=document.createElement('a');link.href=url;link.download='despega-conteos.json';link.click()
 setTimeout(()=>URL.revokeObjectURL(url),5000)
}
function exportData(){let data={app:'Despega',exportedAt:new Date().toISOString(),aviso:'Este archivo contiene datos personales guardados en el navegador. Guárdalo en un lugar seguro.',state:s};let url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='despega-mis-datos.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function importData(){el('importFile')?.click()}
function importMsg(t){const n=el('importMsg');if(n){n.hidden=false;n.textContent=t}}
function handleImportFile(input){handleImport(input?.files?.[0]);if(input)input.value=''}
async function handleImport(file){
 if(!file)return
 if(!['exclusive','session'].includes(writerMode))return importMsg('Este navegador bloqueó el guardado: no se puede importar en este momento.')
 if(file.size>5*1024*1024)return importMsg('Ese archivo supera los 5 MB. Exporta la copia de nuevo desde Despega.')
 let data;try{data=JSON.parse(await file.text())}catch{return importMsg('No se pudo leer el archivo. Debe ser un JSON exportado desde Despega.')}
 let st=data&&data.app==='Despega'&&data.state&&typeof data.state==='object'?data.state:(data&&typeof data.state==='object'&&!Array.isArray(data.state)?data.state:data)
 if(!st||typeof st!=='object'||Array.isArray(st)||(!st.cards&&!st.history&&!st.routes&&!st.notes))return importMsg('Ese archivo no parece un paquete de Despega.')
 if(!confirm('Esto reemplaza los datos actuales de este navegador ('+Object.keys(s.cards||{}).length+' retos valorados) con los del archivo. ¿Continuar?'))return importMsg('No se importó nada. Tus datos siguen igual.')
 const payload=JSON.stringify(st)
 try{
  if(shared||writerMode==='session'){sessionStorage.setItem(key,payload)}
  else{localStorage.setItem(key,payload);expectedData=payload;try{sessionStorage.removeItem(key)}catch{}}
 }catch{return importMsg('No se pudo guardar en este navegador. El almacenamiento puede estar lleno o bloqueado.')}
 s=readState();migrate();hydrate();updatePrivacyBar();go(0);paintPrivacy()
 importMsg('Paquete importado: '+Object.keys(s.cards||{}).length+' retos valorados, '+(s.history||[]).length+' sesiones, '+(s.notes||[]).length+' ideas.')
}
const bio=[
['¿Qué significa que una bacteria sea procariota?','Piensa en dónde está su material genético.','Es una célula sin núcleo delimitado por una membrana. Tiene material genético, aunque no esté encerrado en un núcleo.','Procariotas'],
['Una levadura tiene una sola célula. ¿Eso basta para clasificarla como bacteria?','La cantidad de células y el tipo de célula son criterios diferentes.','No. Las levaduras son hongos unicelulares y eucariotas. Tienen núcleo, a diferencia de las bacterias.','Levaduras'],
['¿Qué diferencia básica hay entre un virus y una bacteria en su organización?','Empieza por decidir si ambos son células.','La bacteria es una célula. Un virus es acelular, por lo que no se clasifica como célula procariota ni eucariota.','Virus y células'],
['¿Qué tienen en común las arqueas y las bacterias respecto al núcleo?','Recuerda el significado de procariota.','Ambas son procariotas. Ninguna tiene un núcleo delimitado por una membrana, aunque pertenecen a dominios distintos.','Arqueas'],
['¿Por qué el tamaño microscópico no basta para clasificar un organismo?','Compara una levadura con una bacteria.','Ambas pueden ser microscópicas, pero la levadura posee un núcleo delimitado por una membrana y la bacteria no.','Criterios de clasificación'],
['Un compañero dice que todos los hongos son multicelulares. ¿Qué ejemplo contradice su afirmación?','Piensa en un hongo de una sola célula.','Las levaduras son ejemplos de hongos unicelulares. Un solo contraejemplo basta para cuestionar la afirmación.','Contraejemplos']
].map(([pregunta,pista,explicacion,tema],i)=>({id:'bio-'+i,pregunta,pista,explicacion,tema}))
const sourceLink='<a href="https://openstax.org/books/microbiology/pages/1-3-types-of-microorganisms" target="_blank" rel="noopener noreferrer">Consultar OpenStax · Microbiology 1.3 ↗</a>'
function migrate(){if(!s.bioVersion){for(let h of [...s.history,s.active])if(h&&h.i>=2)h.i++;s.bioVersion=1}}
const paths=[
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-backpack" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" /> <path d="M8 10h8" /> <path d="M8 18h8" /> <path d="M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" /> <path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" /> </svg> ','Transporte, alimentación o conexión','Apoyos para estudiar','Consulta a Bienestar o al área de apoyos de tu sede. Pregunta por alternativas de alimentación, transporte, acceso a internet o préstamo de equipos.','¿Qué apoyos tienen en mi sede, qué requisitos piden y cuándo puedo solicitarlos?','Antes de ir, confirma el plazo y el canal de solicitud.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-heart" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /> </svg> ','Salud y bienestar personal','Orientación de bienestar','Busca el servicio de salud o Bienestar de tu institución. Puedes empezar preguntando por el canal de atención sin explicar aquí tu situación.','¿Cómo puedo pedir una orientación privada y qué horarios hay en mi sede o en línea?','Esta guía no atiende urgencias. Si existe peligro inmediato, busca ayuda de emergencia en tu localidad.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-book-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /> </svg> ','Una materia o un parcial','Apoyo académico','Identifica un paso que te cuesta y llévalo a una monitoría, tutoría o grupo de estudio. En Avance puedes revisar tu intento y descargar tus preguntas.','¿Podemos revisar un ejemplo y luego comprobar si puedo resolver otro por mi cuenta?','Después de la tutoría, intenta un ejercicio nuevo sin mirar la solución.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-users" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /> <path d="M16 3.128a4 4 0 0 1 0 7.744" /> <path d="M22 21v-2a4 4 0 0 0-3-3.87" /> <circle cx="9" cy="7" r="4" /> </svg> ','Integración, accesibilidad o convivencia','Participación e inclusión','Pregunta a Bienestar o al área de inclusión por ajustes de acceso, redes de pares y canales de convivencia. No necesitas escribir información personal aquí.','¿Con quién puedo hablar en privado sobre una barrera para participar en clase y cómo solicito apoyo?','Si prefieres otra modalidad, pregunta por atención virtual, presencial o un formato accesible.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-compass" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> </svg> ','Mi carrera y mi futuro','Orientación socioocupacional','Piensa en una actividad de tu programa que disfrutas y otra que te genera dudas. Pregunta a orientación o coordinación por una conversación con un tutor o egresado.','¿En qué trabajos se aplica lo que estudio y qué experiencia corta me ayudaría a explorarlos?','Antes de hacer cambios de programa, confirma los pasos y las condiciones con tu institución y Atenea.']]
let chosen=-1,backTo=0
function seek(k=-1){if(view!==9)backTo=view;chosen=k;go(9)}
function exitPath(){chosen=-1;go(backTo)}
function dateLocal(offset=0){let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function followCard(){let f=s.follow;if(!f)return ''
let dueNow=f.day<=dateLocal()
return `<section id="followTop" class="follow"><div class="tag">Mi seguimiento · Guardado en este navegador</div><h2>${dueNow?'¿Pudiste avanzar?':'Revisar el '+esc(f.day.split('-').reverse().join('/'))}</h2><p>${f.wait?'Ya pediste orientación. Puedes revisar la respuesta o buscar otra vía.':'Puedes actualizar este paso cuando quieras.'}</p><div class="row wrap"><button class="light" data-onclick="resolvePath()">Ya lo resolví</button><button class="soft" data-onclick="s.follow.wait=true;s.follow.day=dateLocal(3);save();go(view)">Espero respuesta · Revisar en 3 días</button><button class="light" data-onclick="seek()">Buscar otro apoyo</button><button data-onclick="delete s.follow;save();go(view)">Quitar</button></div></section>`}
function resolvePath(){delete s.follow;save();go(view);insertMarkup(main,'afterbegin','<div class="note green" role="status">Cerraste el seguimiento. Ya puedes continuar con tu estudio.</div>')}
function saveStep(){let date=el('stepDate');date.min=dateLocal();if(!date.reportValidity())return;s.follow={day:date.value,wait:false};save();chosen=-1;go(0);el('followTop')?.scrollIntoView()}
function assistance(){let item=paths[chosen]
return `<section class="box routeBox"><div class="spread"><button class="soft" data-onclick="${item?'seek()':'exitPath()'}"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-left" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m12 19-7-7 7-7" /> <path d="M19 12H5" /> </svg>  ${item?'Ver opciones':'Volver'}</button><span class="tag">Mi ruta de apoyo</span></div>
${!item?`<h1>¿Qué necesitas hoy?</h1><p>Elige una opción para preparar tu consulta. No tienes que contar lo que te pasa.</p><div class="pathlist">${paths.map(([icon,t],i)=>`<button data-onclick="seek(${i})"><span>${icon} ${t}</span><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /> </svg> </button>`).join('')}</div><button class="entryHelp" data-onclick="directory()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>  Buscar mi institución</button>`:`<h1>${item[2]}</h1><p>${item[3]}</p><div class="note"><strong>Una pregunta para empezar</strong><p>${item[4]}</p></div><p>${item[5]}</p><button class="primary" data-onclick="directory()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>  Buscar mi institución</button><small>El directorio reúne 63 instituciones. Confirma servicios, requisitos y horarios con tu sede.</small>
${chosen===2?`<div class="row wrap"><button class="soft" data-onclick="go(3)">Mis dudas en Avance</button>${outbound(academia.courses,'Explorar cursos en Academia Atenea')}</div>`:''}
<details><summary>Si no encuentro el servicio</summary><p>Pide a la coordinación de tu programa el contacto del área responsable. Para consultas sobre Jóvenes a la E o sus espacios de escucha, acude a los canales oficiales de Atenea.</p>${outbound('https://agenciaatenea.gov.co/atencion-y-servicios-la-ciudadania/canales-de-atencion','Canales de Atenea')}<small>El enlace requiere conexión. Despega no envía tu consulta.</small></details>
<div class="follow"><h2>¿Cuándo quieres revisar este paso?</h2><p>Opcional. Se guardan una fecha y un estado general en este navegador. Verás el seguimiento en Inicio y Avance. No hay notificaciones externas.</p><label for="stepDate">Fecha de revisión</label><input type="date" required id="stepDate" min="${dateLocal()}" value="${dateLocal(2)}"><button class="light" data-onclick="saveStep()">${s.follow?'Reemplazar seguimiento actual':'Guardar seguimiento'}</button></div><button data-onclick="exitPath()">Volver sin guardar</button>`}</section>`}

const academia=Object.freeze({
 home:'https://academia.agenciaatenea.gov.co/',
 courses:'https://academia.agenciaatenea.gov.co/cursos/',
 tests:'https://academia.agenciaatenea.gov.co/zona-del-saber/',
 guidance:'https://academia.agenciaatenea.gov.co/orientacion/',
 community:'https://academia.agenciaatenea.gov.co/somos-e/',
 help:'https://academia.agenciaatenea.gov.co/ayuda/'
})
function orientation(){
 const snies='https://snies.mineducacion.gov.co/portal/CONSULTAS-PUBLICAS/Consulta-Programas/'
 return `<section class="box orientation"><h1>Apoyo y carreras</h1>
 <section class="orientationBlock academiaPanel" aria-labelledby="academiaTitle"><h2 id="academiaTitle">Academia Atenea</h2>
 <p>Encuentra cursos, diagnósticos y orientación en la plataforma oficial.</p>
 <div class="row wrap">${outbound(academia.courses,'Explorar cursos')}${outbound(academia.tests,'Diagnósticos y Saber 11')}${outbound(academia.guidance,'Orientación vocacional')}</div>
 <details><summary>Comunidad y ayuda</summary><p>Si participas en un programa de educación posmedia de Atenea, consulta el acceso a SomosE. Para dudas de registro o acceso, usa Ayuda de Academia.</p>
 <div class="row wrap">${outbound(academia.community,'Conocer SomosE')}${outbound(academia.help,'Ayuda de Academia Atenea')}</div></details>
 <div class="academiaPractice"><p>¿Terminaste una lección? Trae tus propios apuntes a Despega y convierte una idea en una pregunta para repasar.</p><button class="soft" type="button" data-onclick="go(7)">Practicar con mis apuntes</button></div>
 <small>Los enlaces abren Academia en otra pestaña. Algunas actividades requieren una cuenta allí. Tus apuntes y tu avance se quedan en Despega.</small></section>
 <div class="orientationBlock"><h2>Investigar un tema</h2><label for="webTerm">Concepto o carrera</label>
 <input id="webTerm" maxlength="300" placeholder="Ej. Ingeniería ambiental" aria-describedby="searchHelp">
 <p id="searchHelp"><small>La búsqueda se envía al buscador que elijas. Revisa quién publica, cuándo y qué fuentes cita.</small></p>
 <div class="row wrap"><button class="soft" type="button" data-onclick="browseNotes(true)">Buscar en Google Académico ↗</button><button class="soft" type="button" data-onclick="browseNotes(false)">Buscar en Google ↗</button></div></div>
 <div class="orientationBlock"><h2>Explorar qué estudiar</h2><p>Compara programas de educación superior por lugar y modalidad en el SNIES.</p>
 <div class="row wrap">${outbound(snies,'Consultar programas en el SNIES')}</div></div>
 <div class="orientationBlock"><h2>Buscar apoyo para estudiar</h2><p>Consulta los canales de la institución o prepara una pregunta para tutoría, monitoría u orientación escolar.</p>
 <div class="row wrap"><button class="soft" type="button" data-onclick="directory()">Buscar mi institución</button><button class="soft" type="button" data-onclick="seek()">Preparar una consulta</button></div></div></section>`
}
function dashboard(){
let a=s.active,h=s.history[0],b=s.block,hasFree=b&&remaining(b)>0&&(b.end||(!h?.next&&(b.rest||b.left<b.min*60000))),dueN=readyDue().filter(q=>!isExampleMatter(routeOf(q))).length
const nextPlan=Boolean(h?.next&&lists[h.i])
let title=a?'Continúa donde quedaste':hasFree?'Tu bloque de enfoque':nextPlan?'Tu próximo paso':'¿Qué vas a estudiar hoy?'
let body=a?(a.rev&&names[a.i]?names[a.i]+' · ':'')+esc(a.goal)+' · '+a.index+' de '+a.ids.length+' preguntas valoradas':hasFree?'Te quedan '+Math.ceil(remaining(b)/60000)+' min de '+(b.rest?'descanso':'enfoque')+'.':nextPlan?esc(h.next):'Organiza una sesión, practica con tus apuntes y vuelve cuando toque repasar.'
let label=a||hasFree?'Retomar':nextPlan?'Retomar mi plan':'Añadir material de estudio'
let act=a||hasFree?'go(1)':nextPlan?'resumePlan()':'go(7)'
let order=names.map((_,i)=>i).slice(3).reverse()
return `<section class="hero"><svg class="art" viewBox="0 0 520 340" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
<circle cx="350" cy="166" r="129" fill="#ffffff32"/><circle cx="350" cy="166" r="102" fill="#ffcf71"/>
<path fill="#ffffffaa" d="M77 114a22 22 0 0 1 23-20 35 35 0 0 1 69 0 24 24 0 0 1 28 20zM388 199a32 32 0 0 1 37-28 46 46 0 0 1 91 0h20v28z"/>
<path fill="#9896ed" d="M0 340Q92 317 195 243T353 236Q410 265 520 203V340Z"/>
<path fill="#6262dc" d="M45 340Q135 269 242 294T436 261L520 238V340Z"/>
<path fill="#38359a" d="M194 340Q320 341 428 298T520 280V340Z"/>
<path fill="none" stroke="#4836b6" stroke-width="3" stroke-linecap="round" stroke-dasharray="7 9" d="M20 282C181 293 208 165 131 186S145 290 276 166"/>
<g stroke="#302887" stroke-width="3" stroke-linejoin="round"><path fill="white" d="M178 119L453 45 333 225 273 156Z"/><path fill="#7465ef" d="M273 156L453 45 287 177 265 217Z"/><path fill="#3b308f" d="M265 217L305 194 287 177Z"/><path fill="#f6f4ff" d="M287 177L453 45 333 225Z"/></g>
<path id="star" fill="#fff" d="M219 38q2 17 17 19-15 2-17 19-2-17-17-19 15-2 17-19"/><use href="#star" x="232" y="176"/><use href="#star" x="-129" y="96"/></svg>
<div class="copy"><div class="tag">${a||hasFree?'Tu sesión':'Tu espacio de estudio'}</div><h1>${title}</h1><p>${body}</p><div class="row wrap"><button class="primary" data-onclick="${act}">${label} <!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /> </svg> </button><button class="light" data-onclick="${a||hasFree||nextPlan?'go(7)':'el(\'routes\').focus()'}"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg>  ${a||hasFree||nextPlan?'Añadir material':'Ver mis materias'}</button></div></div></section>
<div class="studyRoute" role="group" aria-label="Tu ruta de estudio"><button data-onclick="go(7)"><span aria-hidden="true">1</span> Trae tus apuntes</button><button data-onclick="go(1)"><span aria-hidden="true">2</span> Enfócate</button><button data-onclick="go(2)"><span aria-hidden="true">3</span> Vuelve a repasar</button></div><div class="homeStudy"><button class="soft" data-onclick="openStudyQuestion()">Buscar en mis apuntes</button><button class="soft" data-onclick="go(2)">${dueN?'Repasar · '+dueN+' para hoy':'Ir a Repaso'}</button><button class="soft" data-onclick="openReading()">Leer mis apuntes</button></div>
<section class="academiaEntry" aria-labelledby="academiaEntryTitle"><div><h2 id="academiaEntryTitle">Academia Atenea</h2><p>Cursos, preparación para Saber 11 y orientación.</p></div><div class="row wrap">${outbound(academia.home,'Ir a Academia Atenea')}<button class="soft" type="button" data-onclick="go(11)">Ver rutas</button></div></section>
${gameInvite()}<details class="supportEntry"><summary>Apoyo y carreras</summary><p>Si estudias en el colegio, puedes preparar tu pregunta para tu docente u orientación escolar. Si estudias en una institución de educación superior, consulta tutorías o Bienestar.</p><div class="row wrap"><button class="soft" data-onclick="seek()">Preparar una solicitud de apoyo</button><button class="soft" data-onclick="directory()">Buscar mi institución</button><button class="soft" data-onclick="go(11)">Explorar carreras y buscar fuentes</button></div></details>${privacyNotice()}${followCard()}
<h2 id="routes" tabindex="-1">Mis materias</h2>
<details class="why" id="guide"><summary>Probar con ejemplos</summary><p>Elige una materia de demostración o prueba el recorrido con unos apuntes ya escritos.</p><div class="row wrap"><button class="soft" data-onclick="go(7);demoNotes()">Usar apuntes de ejemplo</button><button class="soft" data-onclick="prepare(2)">Microbiología</button><button class="soft" data-onclick="prepare(0)">Razonamiento cuantitativo</button><button class="soft" data-onclick="prepare(1)">Lectura crítica</button></div></details>
<div class="subjects">${order.map(i=>`<button class="card subj ${i===2?'bio':''}" data-onclick="prepare(${i})"><div class="spread"><span class="tile ${i===1?'pink':''}">${i===2?'<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-microscope" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 18h8" /> <path d="M3 22h18" /> <path d="M14 22a7 7 0 1 0 0-14h-1" /> <path d="M9 14h2" /> <path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" /> <path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" /> </svg> ':i===0?'<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-calculator" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="16" height="20" x="4" y="2" rx="2" /> <line x1="8" x2="16" y1="6" y2="6" /> <line x1="16" x2="16" y1="14" y2="18" /> <path d="M16 10h.01" /> <path d="M12 10h.01" /> <path d="M8 10h.01" /> <path d="M12 14h.01" /> <path d="M8 14h.01" /> <path d="M12 18h.01" /> <path d="M8 18h.01" /> </svg> ':'<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-book-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /> </svg> '}</span><small>${i>=3?'Mis apuntes':'Ruta de ejemplo'}</small><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg> </div><h3>${names[i]}</h3><p>${i>=3?modes[s.routes[i-3].mode]:['Descuentos y proporciones','Tesis, inferencias y conectores','Bacterias, hongos y virus'][i]}</p>${bar(amount(i),lists[i].length,'Retos valorados en '+names[i])}<small>${amount(i)} de ${lists[i].length} retos valorados</small></button>`).join('')}</div>
`}
const quiz=[['Soy un hongo de una sola célula y tengo núcleo.','Levadura','Una levadura es eucariota. Ser unicelular no significa ser una bacteria.'],['Soy una entidad acelular.','Virus','Las bacterias y las levaduras son células. Los virus no lo son.'],['Soy una célula sin núcleo delimitado por una membrana.','Bacteria','Entre estas tres opciones, solo la bacteria es procariota. Las arqueas también lo son.']]
function gameInvite(fromReview=false,canPlayOwn=false){
 const hasOwn=canPlayOwn||!fromReview&&all.some(q=>!isExampleMatter(routeOf(q))&&available(q)&&q.explicacion)
 const starter=hasOwn?(fromReview?'playOwn()':'playOwnFromHome()'):'playBio()';
 return `<section class="gameInvite ${fromReview?'gameInviteReview':''}" aria-labelledby="inviteTitle"><div class="gameMark" aria-hidden="true"><span>?</span></div><div class="gameInviteCopy"><h2 id="inviteTitle">Repasa jugando</h2><p>Intenta recordar antes de mirar la respuesta. Tres preguntas como máximo.</p></div><div class="gameInviteActions"><button type="button" class="primary" data-onclick="${starter}">${hasOwn?'Jugar con mis preguntas':fromReview?'Probar el ejemplo':'Jugar y repasar'}</button>${fromReview&&canPlayOwn?'<button class="soft" data-onclick="playBio()">Ver ejemplo</button>':!fromReview?'<button class="soft" data-onclick="go(2)">Elegir materia en Repaso</button>':''}</div></section>`
}
let game
function playBio(){
 const cards=quiz.map(([question,answer,reference])=>({question,answer,reference}))
 for(let n=cards.length-1;n>0;n--){const j=Math.floor(Math.random()*(n+1));[cards[n],cards[j]]=[cards[j],cards[n]]}
 game={n:0,answers:[],cards,stage:'recall',mode:'example',back:view===8?game.back:view}
 go(8)
}
function playOwnFromHome(){selectedReview=null;playOwn()}
function playOwn(){
 const cards=reviewScope().filter(q=>!isExampleMatter(routeOf(q))&&available(q)&&q.explicacion).sort((a,b)=>due(a)-due(b)).slice(0,3)
 if(!cards.length)return playBio()
 game={n:0,answers:[],cards:cards.map(q=>({id:q.id,question:q.pregunta,reference:q.explicacion})),stage:'recall',mode:'personal',back:view===8?game.back:view}
 go(8)
}
function revealGame(){if(game.stage!=='recall')return;game.stage='reveal';go(8);el('gamePrompt')?.focus()}
function checkGame(result){
 if(game.stage!=='reveal')return
 const card=game.cards[game.n]
 if(!card)return
 game.answers[game.n]=game.mode==='personal'?result===true:result===card.answer
 game.stage='feedback';go(8);el('gameFeedback')?.focus()
}
function nextGame(){if(game.stage!=='feedback')return;game.n++;game.stage='recall';go(8)}
function exitGame(){go(game?.back===2?2:0)}
function scheduleFromGame(){
 const ids=game.cards.filter((card,i)=>card.id&&!game.answers[i]).map(card=>card.id)
 const queue=ready().filter(q=>ids.includes(q.id))
 if(!queue.length)return go(2)
 start(true,queue)
}
function gamePage(){
 if(!game)return dashboard()
 const {n,answers,cards,stage,mode}=game,card=cards[n],isPersonal=mode==='personal'
 const correct=answers.filter(Boolean).length
 return `<section class="box gamePage"><div class="gameTop"><span class="tag">${isPersonal?'Tus preguntas':'Ejemplo · Microbiología'}</span><button class="soft" data-onclick="exitGame()">Salir del juego</button></div>
 <h1>${card?(isPersonal?'Repasa jugando':'¿Quién soy?'):'Tu repaso rápido'}</h1>
 ${card?`<div class="gameProgress"><span>Pregunta ${n+1} de ${cards.length}</span>${bar(n,cards.length,'Preguntas completadas')}</div>
 <div class="gameCard"><h2>${card.question}</h2>
 ${stage==='recall'?`<p>Di tu respuesta en voz baja o piénsala antes de mirar.</p><button class="primary" data-onclick="revealGame()">${isPersonal?'Ver respuesta':'Ver opciones'}</button>`:stage==='reveal'?isPersonal?`<div id="gamePrompt" tabindex="-1"><strong>Respuesta de referencia</strong><p>${card.reference}</p></div><div class="row wrap"><button class="primary" data-onclick="checkGame(true)">Lo recordé</button><button class="soft" data-onclick="checkGame(false)">Me faltó algo</button></div>`:
 `<div id="gamePrompt" tabindex="-1"><p>Elige la opción que coincide con lo que recordaste.</p></div><div class="gameChoices">${['Virus','Bacteria','Levadura'].map((label,i)=>`<button class="soft" data-game-choice="${label}" data-onclick="checkGame(this.dataset.gameChoice)"><span aria-hidden="true">${['A','B','C'][i]}</span>${label}</button>`).join('')}</div>`:
 `<div class="gameFeedback ${answers[n]?'gameGood':''}" id="gameFeedback" tabindex="-1"><strong>${isPersonal?(answers[n]?'Lo recordaste':'Vale la pena volver a esta idea'):(answers[n]?'¡Correcto!':'Respuesta correcta · '+card.answer)}</strong><p>${card.reference}</p></div><button class="primary" data-onclick="nextGame()">${n+1===cards.length?'Ver resultado':'Siguiente pregunta'}</button>`}</div>`:
 `<div class="gameResults"><div class="gameScore">${correct}<span> / ${cards.length}</span></div><p>${isPersonal?'Preguntas que recordaste según tu valoración.':'Respuestas correctas en el ejemplo.'}</p></div>
 <h2>Qué conviene revisar</h2>${cards.filter((_,i)=>!answers[i]).map(card=>`<div class="note"><strong>${card.question}</strong><p>${card.reference}</p></div>`).join('')||'<p>Prueba explicar una respuesta con tus propias palabras.</p>'}
 <div class="row wrap">${isPersonal&&correct<cards.length?'<button class="primary" data-onclick="scheduleFromGame()">Repasar las que me costaron</button>':isPersonal?'<button class="primary" data-onclick="go(2)">Ir a Repaso</button>':'<button class="primary" data-onclick="prepare(2)">Practicar Microbiología</button>'}<button class="soft" data-onclick="${isPersonal?'playOwn()':'playBio()'}">Volver a jugar</button></div>`}
 <p class="gameFoot">El juego sirve para practicar. En Repaso puedes valorar una pregunta para programar cuándo volver a verla.</p>
 </section>`
}
function tutor(){let qs=all.filter(q=>s.hard?.[q.id]);return `<div class="note tut"><h2>Mis dudas para tutoría</h2>${qs.length?`<p>Marcaste estos retos como «Olvidé» o «Me costó». Revisa tu intento y lleva una pregunta a tu docente o grupo de estudio.</p>${qs.map(q=>`<details><summary>${names[routeOf(q)]} · ${q.tema||q.pregunta}</summary><p>${q.pregunta}</p><strong>Mi intento</strong><p>${esc(s.attempts?.[q.id]||'Sin registro anterior')}</p><strong>Referencia</strong><p>${q.explicacion}</p></details>`).join('')}<label for="doubt">¿Qué quieres preguntar?</label><textarea id="doubt" placeholder="Me cuesta distinguir… ¿Qué criterio puedo usar?" data-oninput="s.doubt=this.value;save()">${esc(s.doubt)}</textarea><div class="row wrap"><button class="primary" data-onclick="hardPractice()">${s.active?'Retomar sesión':'Practicar 5 min'}</button><button class="light" data-onclick="sheet()">Descargar preguntas <!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg> </button></div><small>Solo incluye las preguntas y tu duda. No se envía a nadie.</small>`:`<p>Cuando algo te cueste, aquí podrás comparar tu intento con la referencia y preparar una pregunta.</p>${s.doubt?`<p>Tu última duda · ${esc(s.doubt)}</p>`:''}`}</div>`}
function sheet(){let line=document.createElement('div'),qs=all.filter(q=>s.hard?.[q.id]);markup(line).html=qs.map(q=>names[routeOf(q)]+' — '+q.pregunta).join('\n\n');let url=URL.createObjectURL(new Blob(['Mis preguntas para tutoría\n\n',line.textContent,'\n\n',s.doubt||''],{type:'text/plain;charset=utf-8'}));let a=document.createElement('a');a.href=url;a.download='Mis-preguntas.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}
function smartQuestion(x,m,index){let p=x.match(/^(.{1,125}?)\s+(son|es|consiste en|se define como|debido a|tienen|tiene|usa|utiliza|sigue|permite|carecen de|carece de)\s+(.+)$/i)||x.match(/^([^:]+)(:)(.+)$/);if(x.endsWith('?')||m===2&&!p)return {pregunta:x,explicacion:''}
if(!p)return {pregunta:'',explicacion:x}
let noun=p[1].trim().replace(/^(Las|Los|El|La|Una|Un)\s/,v=>v.toLowerCase()),verb=p[2].toLowerCase()
let prompt=m===1?'¿Qué afirma el texto sobre '+noun+'?':m===2?'¿Qué método aplicarías para resolver «'+p[1]+'» y por qué?':verb==='debido a'?'¿Por qué ocurre lo siguiente? '+p[1]:verb.includes('carece')?'¿De qué '+verb.slice(0,-3)+' '+noun+'?':['usa','utiliza','sigue','permite'].includes(verb)?'¿Qué '+verb+' '+noun+' según los apuntes?':verb.startsWith('tiene')?'¿Qué característica '+verb+' '+noun+' según los apuntes?':verb==='consiste en'?'¿En qué consiste '+noun+'?':verb===':'?'¿Qué elementos corresponden a «'+p[1]+'»?':'¿Qué '+(verb==='son'?'son':'es')+' '+noun+'?'
return {pregunta:prompt,explicacion:x}}
function resumePlan(){const recent=s.history[0];if(!recent||!lists[recent.i])return go(2);if(recent.next==='Revisar mis dudas en Avance')return go(3);prepare(recent.i,true)}
function prepare(i,resume=false){if(!lists[i])i=0;if(s.active&&i===s.active.i)return go(1);
draft={i,goal:resume?s.history[0]?.next||goals[i]:goals[i],min:25,ctx:0,limit:3};go(4)}
function setup(){let {i,goal,min}=draft
const count=Math.min(lists[i].filter(available).length,draft.energy?1:draft.limit||3)

return `<section class="box setup"><p class="tag">Paso 1 de 3 · Prepara tu práctica</p><h1>${names[i]}</h1><details><summary>Cambiar de materia</summary><div class="row wrap">${names.map((n,j)=>`<button class="chip ${i===j?'on':''}" data-onclick="draft.i=${j};draft.goal=goals[${j}];chooseContext(draft.ctx??0)">${n}</button>`).join('')}</div></details><div class="label">Ritmo de la sesión</div>${energyButtons()}<label for="goal">¿Qué quieres poder explicar o resolver al terminar?</label><input id="goal" maxlength="140" data-oninput="draft.goal=this.value" value="${esc(goal)}"><div class="row wrap" style="margin-top:8px">${picks(i).slice(1).map(v=>`<button class="soft" data-onclick="el('goal').value=draft.goal=this.textContent">${v}</button>`).join('')}</div><div class="label">Duración de Focus</div><div class="row wrap">${[5,10,15,25,40,0].map(m=>`<button class="chip ${m===min?'on':''}" aria-pressed="${m===min}" data-onclick="draft.min=${m};go(4)">${m?m+' min':'Sin reloj'}</button>`).join('')}</div><p>${count?count+(count===1?' pregunta disponible':' preguntas disponibles'):'Sin preguntas disponibles todavía'} · ${min?min+' min':'Sin reloj'}</p><div class="row wrap"><button class="soft" data-onclick="go(0)">Volver</button><button class="primary" data-onclick="start()">Comenzar práctica <!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="m12 5 7 7-7 7" /> </svg> </button><button class="soft" data-onclick="breathe()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-wind" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12.8 19.6A2 2 0 1 0 14 16H2" /> <path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" /> <path d="M9.8 4.4A2 2 0 1 1 11 8H2" /> </svg>  Respirar 15 s antes</button></div></section>`}
function start(rev=false,queue){
const reviewQueue=queue||ready()
let rq=rev?reviewQueue[0]:null
if(rev&&!rq)return go(2)
let {i,goal,min}=rev?{i:routeOf(rq),goal:isNew(rq)?'Practicar preguntas nuevas':'Repasar lo aprendido',min:0}:draft
let ids=(rev?reviewQueue:lists[i].filter(available).sort((a,b)=>{let rank=q=>draft.ctx===1?(s.hard?.[q.id]?0:due(q)&&due(q)<=Date.now()?1:2):0;return rank(a)-rank(b)||due(a)-due(b)})).slice(0,rev?3:draft.energy?1:draft.limit||3).map(q=>q.id)
if(!ids.length){go(2);insertMarkup(main,'afterbegin','<p class="note" role="status">Las preguntas de esa materia todavía no están disponibles. Abre «Próximos repasos» para ver las fechas.</p>');return}
if(s.active){if(!confirm('¿Cambiar de práctica? Las preguntas pendientes seguirán en Repaso. Las valoraciones guardadas se conservan.'))return go(0);preservePending(s.active)}
pauseFree();s.active={i,goal:goal.trim()||goals[i],ids,index:0,rev,min,left:0,ctx:rev?null:draft.ctx,end:min?Date.now()+min*60000:0};go(1)}
const fuentes=[
['Karpicke y Roediger, 2008',18276894],['Cepeda y colaboradores, 2006',16719566],['Rubinstein y colaboradores, 2001',11518143],['Metcalfe, 2017',27648988],['Risko y Gilbert, 2016',27542527],['Albulescu y colaboradores, 2022',36044424]]
const banco={
retomar:[
['Repaso espaciado','Repartir la práctica entre varios días suele ayudar a recordar. En Repaso puedes ver cuándo volver a cada reto.',1],
['Un primer paso','¿Por dónde empezar? Lee tu última meta y elige una sola acción para los próximos minutos.'],
['Antes de abrir los apuntes','¿Qué recuerdas de la última sesión? Escribe una idea y luego compruébala. Practicar el recuerdo puede ayudarte a retenerla.',0],
['Práctica distribuida','Si tienes dos momentos para estudiar, prueba dejar un intervalo entre ellos y volver al mismo tema.',1]],
intentar:[
['Recuperación activa','Intenta responder de memoria antes de consultar la explicación. Esa práctica puede ayudarte a recordar más adelante.',0],
['¿Lo reconoces o lo recuerdas?','Una solución puede parecerte familiar al leerla. Prueba escribir el primer paso sin mirarla.',0],
['En tus palabras','¿Cómo se lo contarías a alguien que faltó a clase? Empieza con una frase y añade un ejemplo.']],
dificultad:[
['Un paso a la vez','Que te haya costado no define tu capacidad. Identifica el primer paso que te generó dudas.'],
['Aprender del error','Revisar la corrección después de un error puede ayudarte a aprender. ¿Qué harías diferente en el próximo intento?',3],
['Revisa tu confianza','Compara lo que esperabas con la explicación. ¿Qué detalle te hizo cambiar de idea?'],
['Divide el problema','Si te atascas, separa lo que sabes de lo que te piden. Usa la pista para elegir el siguiente paso.']],
focus:[
['Una tarea a la vez','Cambiar de tarea puede hacer que tardes más en responder. Prueba cerrar las pestañas que no necesitas.',2],
['Para después','¿Te acordaste de un pendiente? Anótalo aquí. Así puedes consultarlo después sin tener que mantenerlo en mente.',4],
['Un inicio sencillo','Empieza por leer la pregunta completa. Después, identifica qué te pide antes de buscar la respuesta.']],
cierre:[
['Recuerda sin mirar','Cierra los apuntes y escribe una idea que ahora puedas explicar. Después comprueba si te faltó algo.',0],
['Una pausa breve','Una pausa corta puede aliviar el cansancio. Si lo necesitas, descansa antes del siguiente bloque.',5],
['Tu próximo paso','Deja una acción concreta para la próxima sesión. Por ejemplo, «Explicar por qué dos descuentos no se suman».']]}
function advanceTip(k,token){s.tips??={};const prev=s.tips[k];if(prev?.token!==token)s.tips[k]={token,i:((Number.isSafeInteger(prev?.i)?Math.max(-1,prev.i):-1)+1)%banco[k].length}}
function selectTips(n){
let a=s.active,day=new Date().toDateString()
if(n===0)advanceTip('retomar',day)
if(n===1&&!a)advanceTip('focus','idle-'+day)
if(!a)return
a.tipId??=Date.now()
if(n===1){advanceTip('focus',a.tipId);if(a.index<a.ids.length&&!a.feedback)advanceTip('intentar',a.tipId+'-'+a.index)}
if(a.feedback)advanceTip('dificultad',a.tipId+'-'+a.index)
if(n===5||a.index===a.ids.length)advanceTip('cierre',a.tipId)
}
function pill(k,extra=''){const [title,msg,ref]=banco[k][s.tips?.[k]?.i]||banco[k][0],source=fuentes[ref]
return `<aside class="neuro-card neuro-fade-in ${k==='dificultad'?'estado-ajuste':''}" data-tip="${k}"><div class="neuro-header"><span class="neuro-tag">${title}</span></div><p class="neuro-body">${esc(extra)}${msg}</p>${source?`<details><summary>Ver estudio</summary><a target="_blank" rel="noopener noreferrer" href="https://pubmed.ncbi.nlm.nih.gov/${source[1]}/">${source[0]} · PubMed ↗</a></details>`:''}</aside>`}
function message(){let a=s.active;return a?.feedback?pill('dificultad',a.feedback):''}
function duration(x){let m=Math.max(1,Math.round((new Date(x)-Date.now())/60000));return m<60?m+' min':m<1440?Math.round(m/60)+' h':Math.round(m/1440)+' d'}
function parking(){return `<div class="mini"><form data-onsubmit="park(event)"><label for="idea">Anota una distracción para después</label><div class="row"><input id="idea" maxlength="80" placeholder="Anotar una duda para clase" value="${esc(s.idea)}" data-oninput="this.setCustomValidity('');s.idea=this.value;save()"><button class="soft" aria-label="Guardar idea"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-plus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14" /> <path d="M12 5v14" /> </svg> </button></div></form><ul id="notes">${notes()}</ul><p id="noteStatus" class="sr-only" role="status"></p></div>`}
function notes(){return (s.notes||[]).map((v,i)=>`<li>${esc(v)}<button aria-label="Eliminar idea ${i+1}" data-onclick="s.notes.splice(${i},1);refreshNotes('Idea eliminada.')"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg> </button></li>`).join('')}
function refreshNotes(msg=''){save();markup(el('notes')).html=notes();let st=el('noteStatus');if(st)st.textContent=msg}
function park(e){e.preventDefault();let input=el('idea'),v=input.value.trim();if(!v||v.split(/\s+/).length>5){input.setCustomValidity('Usa entre una y cinco palabras.');input.reportValidity();return}(s.notes??=[]).push(v);input.value=s.idea='';refreshNotes('Idea guardada.')}
let mode=0,gain,breathEnd=0
function stopSound(){const previous=audio;audio=null;mode=0;if(previous&&previous.state!=='closed')previous.close().catch(()=>{})}

function sound(n){stopSound();if(n)try{audio=new AudioContext();const currentAudio=audio;currentAudio.resume().catch(()=>{if(audio!==currentAudio)return;stopSound();const controls=el('sounds');if(controls)markup(controls).html=sounds();el('warn').textContent='Este navegador no permitió iniciar el audio.'});let b=audio.createBuffer(1,audio.sampleRate*8,audio.sampleRate),data=b.getChannelData(0),v=0,l=0,m=0,h=0

for(let i=0;i<data.length;i++){let w=Math.random()*2-1;l=.99765*l+w*.099046;m=.963*m+w*.2965164;h=.57*h+w*1.0526913;v=.985*v+.025*w;data[i]=(n===1?(l+m+h+w*.1848)*.065:v)*Math.min(1,i/600,(data.length-i-1)/600)}

let src=audio.createBufferSource();src.buffer=b;src.loop=true;gain=audio.createGain();gain.gain.value=s.volume??.22;src.connect(gain);gain.connect(audio.destination);src.start();mode=n}catch{stopSound();alert('Este navegador no permitió iniciar el audio.')}markup(el('sounds')).html=sounds()}
function sounds(){return `<div class="center">${['Silencio','Lluvia suave','Foco profundo'].map((v,i)=>`<button aria-pressed="${mode===i}" class="chip" data-onclick="sound(${i})">${v}</button>`).join('')}</div>${mode?`<div class="row"><small>${mode===1?'Ruido rosa':'Ruido marrón'}</small><input style="flex:1;min-width:50px" aria-label="Volumen" type="range" min="0" max="0.6" step=".01" value="${esc(s.volume??.22)}" data-oninput="gain.gain.value=s.volume=Number(this.value);save()"></div>`:''}`}
function panel(a){return `<aside class="panel" id="panel"><div class="tag">${a.free?'Focus · Bloque libre':(a.rev?'Repaso':'Focus')+' · Reto '+(a.index+1)+' de '+a.ids.length}</div><div class="dial"><svg viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="102" fill="none" stroke="#e2e3f5" stroke-width="10"/><circle id="arc" cx="110" cy="110" r="102" fill="none" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="100"/></svg><div><small id="phase" role="status"></small><div class="digits" id="clock"></div><small id="legend"></small></div></div><div id="actions" class="center"></div>${clockSettings(a)}<details class="tools"><summary>Sonido, notas y consejos</summary><div class="mini"><div class="label">Ambiente sonoro</div><div id="sounds">${sounds()}</div></div>${parking()}<button class="jump" id="jump" data-onclick="el(s.active.rest?'relax':'task').scrollIntoView()">Ir al contenido <!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-down" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v14" /> <path d="m19 12-7 7-7-7" /> </svg> </button>${pill('focus')}</details></aside>`}
function remaining(a){return Math.max(0,a.end?a.end-Date.now():a.left||0)}
function tick(){if(view===6&&el('breath')){let ms=breathEnd-Date.now();if(ms<=0){start();return}el('breath').textContent=((15000-ms)%5000<2500?'Inhala':'Exhala')+' · '+Math.ceil(ms/1000)+' s';return}
let a=s.active||s.block;if(!a||!el('clock'))return
let ms=remaining(a),t=Math.ceil(ms/1000),total=a.rest?breakMinutes(a.restMin)*60000:a.min*60000,done=total&&!ms,phase=a.rest?'Descanso':'Enfoque'
el('panel').classList.toggle('rest',!!a.rest)
el('arc').style.strokeDashoffset=total?100-100*ms/total:100-100*(a.index+1)/a.ids.length
el('clock').textContent=total?[Math.floor(t/60),t%60].map(x=>String(x).padStart(2,'0')).join(':'):a.index+1+' / '+a.ids.length
let label=done?phase+' terminado':!total?'Sin reloj':!a.end&&a.free&&a.left===total?'Listo':!a.end?'En pausa':phase
if(el('phase').textContent===label)return
el('phase').textContent=label;el('legend').textContent=total?(total/60000)+' min':'Preguntas'
const controls=el('actions'),focused=controls.contains(document.activeElement)?document.activeElement.getAttribute('data-onclick'):null
 markup(controls).html=(ms?`<button class="primary" id="pause" data-onclick="pause()">${a.end?'<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-pause" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect x="14" y="3" width="5" height="18" rx="1" /> <rect x="5" y="3" width="5" height="18" rx="1" /> </svg>  Pausar':a.free&&a.left===a.min*60000?'<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>  Iniciar bloque':'<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-play" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" /> </svg>  Reanudar'}</button><button class="soft" aria-label="Reiniciar reloj" title="Reiniciar reloj" data-onclick="restartClock()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-rotate-ccw" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /> <path d="M3 3v5h5" /> </svg> </button>`:'')+(a.rest?'<button class="soft" data-onclick="rest(false)">Terminar descanso</button>':`<button class="soft" data-onclick="rest(true)">Iniciar descanso · ${breakMinutes(s.breakMin)} min</button>${done?'<button class="primary" data-onclick="restartClock()">Otro bloque</button>':''}`)
 if(focused){
  const buttons=[...controls.querySelectorAll('button')]
  const matching=buttons.find(button=>button.getAttribute('data-onclick')===focused)||buttons[0]
  matching?.focus({preventScroll:true})
 }
}
let clockLoop=null,breathRemaining=null
function pauseStudyClock(){
 const clock=s.active||s.block
 if(!clock?.end)return false
 clock.left=remaining(clock)
 clock.end=0
 return true
}
function syncClock(){
 clearInterval(clockLoop);clockLoop=null
 if(document.hidden||![1,6].includes(view))return
 if(!el('breath')&&!el('clock'))return
 tick()
 if(el('breath')||el('clock')){clearInterval(clockLoop);clockLoop=setInterval(tick,250)}
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(view===6)breathRemaining=Math.max(0,breathEnd-Date.now())
  if(view===1&&pauseStudyClock())save()
  if(view===1)stopSound()
 }
 if(!document.hidden){
  if(view===6&&breathRemaining!==null){breathEnd=Date.now()+breathRemaining;breathRemaining=null}
  if(view===1&&el('sounds'))markup(el('sounds')).html=sounds()
 }
 syncClock()
})
function restartClock(){let a=s.active||s.block;if(a.free&&!a.rest)return block(a.min);if(remaining(a)&&!confirm('¿Reiniciar solo el reloj? Tu respuesta se conserva.'))return;a.end=Date.now()+(a.rest?breakMinutes(a.restMin):a.min)*60000;save();tick()}
function pause(){const a=s.active||s.block;if(!a)return;if(!pauseStudyClock())a.end=Date.now()+a.left;save();tick()}
function clockSettings(a){
 const restTime=breakMinutes(a.restMin??s.breakMin)
 return `<details class="clockSettings"><summary>Ajustar reloj y descanso</summary><form data-onsubmit="adjustClock(event)"><div class="clockFields"><label for="focusMinutes">Focus (min)<input id="focusMinutes" name="focusMinutes" type="number" min="${a.free?1:0}" max="180" value="${a.min}" required ${a.rest?'disabled':''}></label><label for="breakMinutes">Descanso (min)<input id="breakMinutes" name="breakMinutes" type="number" min="1" max="60" value="${restTime}" required ${a.rest?'disabled':''}></label></div><small>Aplicar un tiempo distinto reinicia el reloj de Focus y conserva tu respuesta. ${a.free?'':'Usa 0 si quieres practicar sin reloj.'}</small><button class="soft" type="submit" ${a.rest?'disabled':''}>Aplicar tiempos</button></form></details>`
}
function breakMinutes(value){return Number.isInteger(value)&&value>=1&&value<=60?value:5}
function rest(on){
 const a=s.active||s.block
 if(!a||Boolean(a.rest)===on)return
 if(on){a.resume=remaining(a);a.running=Boolean(a.end);a.restMin=breakMinutes(s.breakMin);a.left=0;a.end=Date.now()+a.restMin*60000}
 else{a.left=a.resume||0;a.end=a.running&&a.left?Date.now()+a.left:0}
 a.rest=on;save();go(1)
}
function adjustClock(event){
 event.preventDefault()
 const a=s.active||s.block,data=new FormData(event.target),min=Number(data.get('focusMinutes')),restTime=Number(data.get('breakMinutes'))
 if(!a||a.rest||!Number.isInteger(min)||min<(a.free?1:0)||min>180||!Number.isInteger(restTime)||restTime<1||restTime>60)return
 s.breakMin=restTime
 if(min!==a.min){const running=Boolean(a.end)&&remaining(a)>0;a.min=min;a.left=min*60000;a.end=running&&min?Date.now()+a.left:0}
 save();go(1);el('panel').querySelector('summary')?.focus()
}
function breathe(){if(s.active)return start();breathRemaining=null;breathEnd=Date.now()+15000;go(6)}
function breathing(){return `<section class="box" style="text-align:center"><div class="tag">Antes de empezar</div><h1>Respira a tu ritmo</h1><p>${esc(draft.goal)}</p><div class="orb" id="breath"></div><p>El bloque empezará al terminar los 15 segundos.</p><div class="center"><button class="soft" data-onclick="go(4)">Volver</button><button class="primary" data-onclick="start()">Empezar ahora</button></div></section>`}
const contexts=[
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-book-open" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M12 5v16" /> <path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" /> </svg> ','Con calma',25,3,'Explica paso a paso.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-briefcase" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /> <rect width="20" height="14" x="2" y="6" rx="2" /> </svg> ','Estudio y trabajo',15,2,'Prioriza lo pendiente.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-bus" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M8 6v6" /> <path d="M15 6v6" /> <path d="M2 12h19.6" /> <path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2s-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" /> <circle cx="7" cy="18" r="2" /> <path d="M9 18h5" /> <circle cx="16" cy="18" r="2" /> </svg> ','En ruta',10,2,'Basta una idea clave.'],
['<!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-leaf" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20" /> <path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13" /> </svg> ','Con poca energía',5,1,'Un solo reto.']]
function chooseContext(k){let ctx=contexts[k];if(view===1){const subject=el('focusSubject');if(!subject||!subject.value){el('focusSubjectHint').textContent='Elige una materia propia o un tema de ejemplo para practicar con preguntas.';subject?.focus();return}let i=Number(subject.value);if(!lists[i])return;draft={i,goal:goals[i]}}
let n=Math.min(ctx[3],lists[draft.i].length)
if(!draft.goal||draft.goal===goals[draft.i]||draft.goal===draft.suggested){draft.suggested=k===0?goals[draft.i]:k===2?'Recordar lo esencial en pocas palabras':k===1?'Resolver lo que me cuesta más':'Explicar una idea con mis palabras';draft.goal=draft.suggested}
Object.assign(draft,{ctx:k,min:ctx[2],limit:n,energy:k===3});go(4)}

function energyButtons(){return `<div class="ctxgrid">${contexts.map(([icon,name,m,n,hint],i)=>`<button class="chip context" aria-pressed="${view===4&&draft.ctx===i}" data-onclick="chooseContext(${i})"><span>${icon} ${name}</span><small>${m} min · ${n===1?'1 reto':'hasta '+n+' retos'}</small><small>${hint}</small></button>`).join('')}</div>`}
const institutions=[{"n":"Universidad Nacional de Colombia (Bogotá)","s":"UNAL","g":1,"alias":"nacional nacho","src":0,"a":["Administración","Antropología y  artes liberales","Arquitectura y afines","Artes plásticas, visuales y afines","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Enfermería","Filosofía, teología y afines","Física","Geografía, historia","Geología, otros programas de ciencias naturales","Ingeniería agronómica, pecuaria y afines","Ingeniería agrícola, forestal y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Ingeniería química y afines","Lenguas modernas, literatura, linguística y afines","Matemáticas, estadística y afines","Medicina","Medicina veterinaria","Música","Nutrición y dietética","Odontología","Psicología","Química y afines","Sociología, trabajo social y afines","Terapias","Zootecnia"],"links":[["Tutorías y acompañamiento académico","https://diracad.bogota.unal.edu.co/directorio-acompanamiento-estudiantil/acompanamiento-de-la-sede-bogota"],["Bienestar de la sede","https://diracad.bogota.unal.edu.co/directorio-acompanamiento-estudiantil/acompanamiento-de-bienestar-de-la-sede"]],"note":""},{"n":"Universidad Distrital Francisco José de Caldas","s":"UD","g":1,"alias":"UDFJC distri","src":0,"a":["Administración","Artes plásticas, visuales y afines","Artes representativas","Bibliotecología, otros de ciencias sociales y humanas","Biología, microbiología y afines","Comunicación social, periodismo y afines","Educación","Enfermería","Física","Ingeniería agrícola, forestal y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Matemáticas, estadística y afines","Música","Química y afines"],"links":[["Oficina de Bienestar","https://bienestar.udistrital.edu.co/quienes-somos/"]],"note":""},{"n":"Universidad Pedagógica Nacional","s":"UPN","g":1,"alias":"","src":0,"a":["Educación"],"links":[["Orientación estudiantil GOAE","https://bienestar.upn.edu.co/grupo-de-orientacion-y-acompanamiento-estudiantil-goae/"]],"note":""},{"n":"Universidad Colegio Mayor de Cundinamarca","s":"Unicolmayor","g":1,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Bacteriología","Derecho y afines","Diseño","Economía","Ingeniería civil y afines","Sociología, trabajo social y afines"],"links":[["Portal institucional","https://www.unicolmayor.edu.co/"]],"note":"Apertura pendiente de confirmar. Contacta a la coordinación de tu programa o consulta los canales de Atenea."},{"n":"Escuela Tecnológica Instituto Técnico Central","s":"ETITC","g":1,"alias":"","src":0,"a":["Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines"],"links":[["Bienestar universitario","https://etitc.edu.co/es/page/bienestaruniversitario"]],"note":""},{"n":"Servicio Nacional de Aprendizaje (SENA)","s":"SENA","g":1,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Artes plásticas, visuales y afines","Artes representativas","Bibliotecología, otros de ciencias sociales y humanas","Biología, microbiología y afines","Contaduría pública","Deportes, educación física y recreación","Diseño","Economía","Ingeniería agroindustrial, alimentos y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería civil y afines","Ingeniería de minas, metalurgia y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Ingeniería química y afines","Medicina","Otras ingenierías","Publicidad y afines","Química y afines","Sin clasificar","Terapias"],"links":[["Familia SENA","https://www.sena.edu.co/la-entidad/familia-sena"]],"note":""},{"n":"Universidad Nacional Abierta y a Distancia","s":"UNAD","g":1,"alias":"","src":0,"a":["Administración","Agronomía","Artes plásticas, visuales y afines","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Deportes, educación física y recreación","Derecho y afines","Diseño","Economía","Educación","Filosofía, teología y afines","Ingeniería agroindustrial, alimentos y afines","Ingeniería agrícola, forestal y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Música","Psicología","Salud pública","Sin clasificar","Sociología, trabajo social y afines","Zootecnia"],"links":[["Bienestar Integral Unadista","https://visae.unad.edu.co/bienestar/"],["Consejería académica","https://academia.unad.edu.co/pregrado-posgrado/atencion/consejeria-academica"]],"note":""},{"n":"Universidad de Pamplona","s":"Unipamplona","g":1,"alias":"","src":0,"a":["Economía","Educación"],"links":[["Bienestar universitario","https://www.unipamplona.edu.co/bienestaruniversitario/"]],"note":""},{"n":"Universidad del Tolima","s":"UT","g":1,"alias":"","src":0,"a":["Administración","Biología, microbiología y afines","Educación","Salud pública"],"links":[["Contactos de Bienestar","https://administrativos.ut.edu.co/vicerrectoria-de-desarrollo-humano/bienestar/contactos.html"]],"note":""},{"n":"Universidad de los Andes","s":"Uniandes","g":2,"alias":"Andes losandes","src":0,"a":["Administración","Antropología y  artes liberales","Arquitectura y afines","Artes plásticas, visuales y afines","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Derecho y afines","Diseño","Economía","Educación","Filosofía, teología y afines","Física","Geografía, historia","Geología, otros programas de ciencias naturales","Ingeniería agroindustrial, alimentos y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería biomédica y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Ingeniería química y afines","Lenguas modernas, literatura, linguística y afines","Matemáticas, estadística y afines","Medicina","Música","Psicología","Química y afines","Sociología, trabajo social y afines"],"links":[["Apoyo para la vida universitaria","https://decanaturadeestudiantes.uniandes.edu.co/apoyo-para-la-vida-universitaria"]],"note":""},{"n":"Pontificia Universidad Javeriana","s":"PUJ","g":2,"alias":"javeriana","src":0,"a":["Administración","Arquitectura y afines","Artes representativas","Bacteriología","Bibliotecología, otros de ciencias sociales y humanas","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Economía","Educación","Enfermería","Ingeniería ambiental, sanitaria y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Matemáticas, estadística y afines","Música","Psicología","Química y afines"],"links":[["Mentes Colectivas","https://www.javeriana.edu.co/mentescolectivas/"]],"note":""},{"n":"Colegio Mayor de Nuestra Señora del Rosario","s":"U. del Rosario","g":2,"alias":"universidad del rosario","src":0,"a":["Administración","Antropología y  artes liberales","Arquitectura y afines","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Derecho y afines","Diseño","Economía","Educación","Enfermería","Geografía, historia","Geología, otros programas de ciencias naturales","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Matemáticas, estadística y afines","Medicina","Música","Otros programas asociados a bellas artes","Psicología","Publicidad y afines","Sin clasificar","Sociología, trabajo social y afines","Terapias"],"links":[["Programa Guiarte","https://urosario.edu.co/guiarte-v2"]],"note":""},{"n":"Universidad Externado de Colombia","s":"Externado","g":2,"alias":"","src":0,"a":["Administración","Antropología y  artes liberales","Artes plásticas, visuales y afines","Bibliotecología, otros de ciencias sociales y humanas","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Economía","Filosofía, teología y afines","Geografía, historia","Matemáticas, estadística y afines","Psicología","Sociología, trabajo social y afines"],"links":[["Bienestar universitario","https://www.uexternado.edu.co/bienestar-universitario/"]],"note":""},{"n":"Universidad de La Sabana","s":"La Sabana","g":2,"alias":"","src":0,"a":["Administración","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Derecho y afines","Economía","Educación","Enfermería","Filosofía, teología y afines","Ingeniería agroindustrial, alimentos y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Ingeniería química y afines","Medicina","Otros programas asociados a bellas artes","Psicología","Terapias"],"links":[["Bienestar y experiencia estudiantil","https://www.unisabana.edu.co/experiencia-bienestar?L=0"]],"note":""},{"n":"Fundación Universidad de Bogotá Jorge Tadeo Lozano","s":"Utadeo","g":2,"alias":"tadeo","src":0,"a":["Administración","Agronomía","Arquitectura y afines","Artes plásticas, visuales y afines","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Diseño","Economía","Geografía, historia","Ingeniería agroindustrial, alimentos y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Ingeniería química y afines","Lenguas modernas, literatura, linguística y afines","Matemáticas, estadística y afines"],"links":[["Apoyo académico","https://www.utadeo.edu.co/es/link/bienestar-universitario/72301/apoyo-academico"]],"note":""},{"n":"Universidad El Bosque","s":"UEB","g":2,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Artes plásticas, visuales y afines","Artes representativas","Biología, microbiología y afines","Ciencia política, relaciones internacionales","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Enfermería","Ingeniería ambiental, sanitaria y afines","Ingeniería biomédica y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Instrumentación quirúrgica","Lenguas modernas, literatura, linguística y afines","Matemáticas, estadística y afines","Medicina","Música","Odontología","Optometría, otros programas de ciencias de la salud","Psicología","Química y afines","Sin clasificar"],"links":[["Portal estudiantil","https://estudiantes.unbosque.edu.co/"]],"note":"Busca Bienestar o tutorías dentro del portal."},{"n":"Universidad Sergio Arboleda","s":"USA","g":2,"alias":"","src":0,"a":["Administración","Artes plásticas, visuales y afines","Artes representativas","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Filosofía, teología y afines","Formación relacionada con el campo militar o policial","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Matemáticas, estadística y afines","Música","Psicología","Sociología, trabajo social y afines"],"links":[["Orientación emocional","https://www.usergioarboleda.edu.co/bienestar-universitario/orientacion-emocional"]],"note":""},{"n":"Universidad de La Salle","s":"Unisalle","g":2,"alias":"unisalle Universidad La Salle","src":0,"a":["Administración","Arquitectura y afines","Bibliotecología, otros de ciencias sociales y humanas","Biología, microbiología y afines","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Filosofía, teología y afines","Ingeniería agroindustrial, alimentos y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería química y afines","Matemáticas, estadística y afines","Medicina veterinaria","Optometría, otros programas de ciencias de la salud","Sin clasificar","Sociología, trabajo social y afines","Zootecnia"],"links":[["Orientación","https://lasalle.edu.co/es/orientacion"]],"note":""},{"n":"Universidad Santo Tomás","s":"USTA","g":2,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Deportes, educación física y recreación","Derecho y afines","Diseño","Economía","Educación","Filosofía, teología y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería biomédica y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Matemáticas, estadística y afines","Psicología","Sin clasificar","Sociología, trabajo social y afines","Zootecnia"],"links":[["Bienestar institucional","https://bienestarinstitucional.usta.edu.co/"]],"note":""},{"n":"Universidad Central","s":"UCentral","g":2,"alias":"","src":0,"a":["Administración","Biología, microbiología y afines","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Economía","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Lenguas modernas, literatura, linguística y afines","Publicidad y afines","Sin clasificar","Sociología, trabajo social y afines"],"links":[["Asesoría y acompañamiento","https://www.ucentral.edu.co/bienestar/asesoria-acompanamiento"]],"note":""},{"n":"Universidad EAN","s":"EAN","g":2,"alias":"","src":0,"a":["Administración","Comunicación social, periodismo y afines","Contaduría pública","Economía","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería química y afines","Lenguas modernas, literatura, linguística y afines","Otras ingenierías","Psicología"],"links":[["Apoyo personal","https://universidadean.edu.co/estudiantes/ean-contigo/apoyo-personal"]],"note":""},{"n":"Corporación Universitaria Minuto de Dios","s":"UNIMINUTO","g":2,"alias":"uniminuto minuto","src":0,"a":["Administración","Artes plásticas, visuales y afines","Comunicación social, periodismo y afines","Contaduría pública","Diseño","Educación","Ingeniería agrícola, forestal y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Otras ingenierías","Psicología","Publicidad y afines","Sin clasificar","Sociología, trabajo social y afines"],"links":[["Acompañamiento y permanencia","https://www.uniminuto.edu/acompanamiento-y-permanencia-uniminuto"]],"note":""},{"n":"Universidad Manuela Beltrán","s":"UMB","g":2,"alias":"","src":0,"a":["Administración","Artes plásticas, visuales y afines","Comunicación social, periodismo y afines","Derecho y afines","Enfermería","Ingeniería ambiental, sanitaria y afines","Ingeniería biomédica y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Otros programas asociados a bellas artes","Psicología","Terapias"],"links":[["Apoyo académico y psicosocial","https://umb.edu.co/acompanamiento-y-seguimiento-academico/"]],"note":""},{"n":"Corporación Universitaria Iberoamericana","s":"IBERO","g":2,"alias":"ibero","src":0,"a":["Administración","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Economía","Educación","Ingeniería administrativa y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Sin clasificar"],"links":[["Bienestar universitario","https://www.ibero.edu.co/experiencia-al-estudiante/bienestar-universitario"]],"note":""},{"n":"Corporación Universidad Piloto de Colombia","s":"Unipiloto","g":2,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Contaduría pública","Diseño","Economía","Ingeniería administrativa y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Otras ingenierías"],"links":[["Orientación universitaria","https://www.unipiloto.edu.co/bienestar/programa-de-orientacion-universitaria-pou/"]],"note":""},{"n":"Universidad La Gran Colombia","s":"UGC","g":2,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Economía","Educación","Ingeniería civil y afines"],"links":[["Bienestar universitario","https://ugc.edu.co/bogota/vive-la-u/bienestar-universitario/"]],"note":""},{"n":"Universidad Libre (Bogotá)","s":"Unilibre","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública","Deportes, educación física y recreación","Derecho y afines","Educación","Filosofía, teología y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines"],"links":[["Permanencia y graduación","https://www.unilibre.edu.co/bienestar-universitario/permanencia-y-graduacion-con-calidad/"]],"note":""},{"n":"Politécnico Grancolombiano","s":"Poli","g":2,"alias":"","src":0,"a":["Administración","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Psicología"],"links":[["Bienestar universitario","https://www.poli.edu.co/bienestar-universitario"]],"note":""},{"n":"Universidad Escuela Colombiana de Ingeniería Julio Garavito","s":"Escuela Ing.","g":2,"alias":"ECI escuela colombiana ingenieria","src":0,"a":["Administración","Economía","Ingeniería administrativa y afines","Ingeniería agroindustrial, alimentos y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería biomédica y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Matemáticas, estadística y afines"],"links":[["Bienestar universitario","https://www.escuelaing.edu.co/es/campus/presentacion-bienestar-universitario/"]],"note":""},{"n":"Fundación Universitaria Konrad Lorenz","s":"Konrad Lorenz","g":2,"alias":"","src":0,"a":["Administración","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Matemáticas, estadística y afines","Psicología"],"links":[["Consejería académica","https://mediouniversitario.konradlorenz.edu.co/consejeria-academica/"]],"note":""},{"n":"Fundación Universitaria Los Libertadores","s":"Los Libertadores","g":2,"alias":"","src":0,"a":["Administración","Ciencia política, relaciones internacionales","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Matemáticas, estadística y afines","Psicología","Publicidad y afines","Sin clasificar"],"links":[["Bienestar universitario","https://www.ulibertadores.edu.co/bienestar-universitario/"]],"note":""},{"n":"Fundación Universitaria del Área Andina","s":"Areandina","g":2,"alias":"","src":0,"a":["Administración","Comunicación social, periodismo y afines","Contaduría pública","Deportes, educación física y recreación","Derecho y afines","Diseño","Economía","Educación","Ingeniería biomédica y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Instrumentación quirúrgica","Medicina","Terapias"],"links":[["Orientación y permanencia","https://www.areandina.edu.co/servicios-al-estudiante/orientacion-y-permanencia-estudiantil"]],"note":""},{"n":"Corporación Unificada Nacional de Educación Superior","s":"CUN","g":2,"alias":"cun","src":0,"a":["Administración","Comunicación social, periodismo y afines","Contaduría pública","Diseño","Ingeniería agroindustrial, alimentos y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería química y afines","Publicidad y afines","Sin clasificar"],"links":[["Permanencia y bienestar","https://cun.edu.co/permanenciaybienestar/"]],"note":""},{"n":"Universidad Antonio Nariño","s":"UAN","g":2,"alias":"","src":0,"a":["Administración","Arquitectura y afines","Artes plásticas, visuales y afines","Artes representativas","Biología, microbiología y afines","Contaduría pública","Derecho y afines","Diseño","Economía","Educación","Enfermería","Ingeniería ambiental, sanitaria y afines","Ingeniería biomédica y afines","Ingeniería civil y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería eléctrica y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Medicina","Medicina veterinaria","Música","Odontología","Optometría, otros programas de ciencias de la salud","Psicología","Química y afines"],"links":[["Asesorías y orientación","https://www.uan.edu.co/component/content/article/asesorias-y-orientaciones-bienestar-universitario?Itemid=101&catid=233"]],"note":""},{"n":"Universidad Cooperativa de Colombia","s":"UCC","g":2,"alias":"","src":0,"a":["Administración","Comunicación social, periodismo y afines","Contaduría pública","Derecho y afines","Economía","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Odontología","Psicología"],"links":[["Bienestar y experiencia","https://www.ucc.edu.co/bienestar-y-experiencia/Paginas/default.aspx"]],"note":""},{"n":"Fundación Universitaria Juan N. Corpas","s":"Corpas","g":2,"alias":"","src":0,"a":["Educación","Enfermería","Medicina","Música"],"links":[["Bienestar y salud","https://www.juanncorpas.edu.co/bienestar/salud/"]],"note":""},{"n":"Fundación Universitaria Cafam","s":"Unicafam","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública","Deportes, educación física y recreación","Ingeniería administrativa y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Matemáticas, estadística y afines"],"links":[["Bienestar y trayectoria","https://www.unicafam.edu.co/index.php/bienestar-y-trayectoria/"]],"note":""},{"n":"Universidad ECCI","s":"ECCI","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública","Deportes, educación física y recreación","Derecho y afines","Diseño","Economía","Enfermería","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Ingeniería química y afines","Lenguas modernas, literatura, linguística y afines","Matemáticas, estadística y afines","Medicina","Otros programas asociados a bellas artes","Sin clasificar"],"links":[["Portal institucional","https://www.ecci.edu.co/"]],"note":"Busca Bienestar o tutorías dentro del portal."},{"n":"Fundación Universitaria para el Desarrollo Humano","s":"UNINPAHU","g":2,"alias":"inpahu","src":0,"a":["Administración","Artes plásticas, visuales y afines","Bibliotecología, otros de ciencias sociales y humanas","Comunicación social, periodismo y afines","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines","Salud pública"],"links":[["Bienestar institucional","https://uninpahu.edu.co/bienestar-universitario/"]],"note":""},{"n":"Fundación Universitaria Compensar","s":"UCompensar","g":2,"alias":"","src":0,"a":["Administración","Artes plásticas, visuales y afines","Diseño","Educación","Ingeniería biomédica y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Matemáticas, estadística y afines"],"links":[["Consejería psicosocial","https://ucompensar.edu.co/preguntas-frecuentes/que-debo-hacer-si-requiero-de-una-consejeria-psicosocial/"]],"note":""},{"n":"Fundación Universitaria Agraria de Colombia","s":"UNIAGRARIA","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública","Derecho y afines","Ingeniería agroindustrial, alimentos y afines","Ingeniería ambiental, sanitaria y afines","Ingeniería civil y afines","Ingeniería industrial y afines","Ingeniería mecánica y afines","Medicina veterinaria","Zootecnia"],"links":[["Medio universitario","https://uniagraria.edu.co/es/unidad-del-medio-universitario/"]],"note":""},{"n":"Universitaria Agustiniana","s":"UNIAGUSTINIANA","g":2,"alias":"","src":0,"a":["Ingeniería de sistemas, telemática y afines"],"links":[["Portal institucional","https://www.uniagustiniana.edu.co/"]],"note":"Apertura pendiente de confirmar. Contacta a la coordinación de tu programa o consulta los canales de Atenea."},{"n":"Universidad de San Buenaventura (Bogotá)","s":"USB Bogotá","g":2,"alias":"","src":0,"a":["Administración","Ciencia política, relaciones internacionales","Contaduría pública","Derecho y afines","Educación","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería mecánica y afines","Lenguas modernas, literatura, linguística y afines","Otras ingenierías","Psicología","Sin clasificar"],"links":[["Bienestar institucional","https://www.usbbog.edu.co/bienestar-institucional/"]],"note":""},{"n":"Fundación Universitaria San Mateo","s":"San Mateo","g":2,"alias":" San Mateo Educación Superior","src":0,"a":["Administración","Contaduría pública","Diseño","Ingeniería ambiental, sanitaria y afines","Ingeniería de sistemas, telemática y afines","Ingeniería electrónica, telecomunicaciones y afines","Ingeniería industrial y afines","Otros programas asociados a bellas artes"],"links":[["Permanencia y graduación","https://www.sanmateo.edu.co/permanencia_graduacion.html"]],"note":""},{"n":"Fundación Universitaria Sanitas","s":"Unisanitas","g":2,"alias":"","src":0,"a":["Enfermería","Psicología"],"links":[["Retención y acompañamiento","https://www.unisanitas.edu.co/es/retencion-acompanamiento"]],"note":""},{"n":"Escuela Colombiana de Rehabilitación","s":"ECR","g":2,"alias":" Fundación Escuela Colombiana de Rehabilitación","src":0,"a":["Administración","Diseño","Terapias"],"links":[["Bienestar universitario","https://www.ecr.edu.co/bienestar-universitario/"]],"note":""},{"n":"Fundación Universitaria Empresarial de la CCB","s":"Uniempresarial","g":2,"alias":"camara comercio bogota Fundación Universitaria Empresarial de la Cámara de Comercio de Bogotá","src":0,"a":["Administración","Diseño","Economía","Ingeniería de sistemas, telemática y afines","Ingeniería industrial y afines"],"links":[["Portal estudiantil","https://uniempresarial.edu.co/estudiantes/"]],"note":"Busca Bienestar o tutorías dentro del portal."},{"n":"Fundación Universitaria Monserrate","s":"Unimonserrate","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública","Educación","Filosofía, teología y afines","Ingeniería de sistemas, telemática y afines","Ingeniería química y afines","Sociología, trabajo social y afines"],"links":[["Bienestar","https://unimonserrate.edu.co/bienestar-4/"]],"note":""},{"n":"Institución Universitaria Colombo Americana","s":"ÚNICA","g":2,"alias":"","src":0,"a":["Educación"],"links":[["Bienestar","https://unica.edu.co/comunidad-unica/bienestar"]],"note":""},{"n":"Universidad de Ciencias Aplicadas y Ambientales","s":"U.D.C.A","g":2,"alias":"UDCA","src":0,"a":["Administración","Biología, microbiología y afines","Contaduría pública","Deportes, educación física y recreación","Derecho y afines","Enfermería","Geología, otros programas de ciencias naturales","Ingeniería administrativa y afines","Ingeniería agronómica, pecuaria y afines","Ingeniería ambiental, sanitaria y afines","Medicina","Medicina veterinaria","Química y afines","Zootecnia"],"links":[["Bienestar y desarrollo humano","https://www.udca.edu.co/bienestar-y-desarrollo-humano/"]],"note":""},{"n":"Fundación Universitaria Horizonte","s":"UniHorizonte","g":2,"alias":"","src":0,"a":["Ingeniería industrial y afines"],"links":[["Bienestar universitario","https://unihorizonte.edu.co/soy-generacion-h/bienestar-universitario"]],"note":""},{"n":"Fundación de Educación Superior Nueva América","s":"FESNA","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública"],"links":[["Bienestar institucional","https://www.nuevaamerica.edu.co/bienestar/"]],"note":""},{"n":"Politécnico Internacional","s":"PI","g":3,"alias":" Politécnico Internacional Institución de Educación Superior","src":1,"a":["Atención integral a la primera infancia"],"links":[["Servicios estudiantiles","https://politecnicointernacional.edu.co/bienestar-universitario/"]],"note":""},{"n":"Corporación Tecnológica Industrial Colombiana","s":"TEINCO","g":2,"alias":"","src":0,"a":["Administración","Contaduría pública","Ingeniería de sistemas, telemática y afines","Ingeniería mecánica y afines","Sin clasificar"],"links":[["Bienestar estudiantil","https://teinco.edu.co/nuestra-institucion/bienestar-estudiantil/"]],"note":""},{"n":"Corporación Internacional para el Desarrollo Educativo","s":"CIDE","g":2,"alias":"","src":0,"a":["Diseño"],"links":[["Bienestar","https://cide.edu.co/bienestar"]],"note":""},{"n":"Fundación Tecnológica Autónoma de Bogotá","s":"FABA","g":2,"alias":"","src":0,"a":["Administración","Medicina","Sin clasificar"],"links":[["Portal institucional","https://www.faba.edu.co/"]],"note":"Canal general. Pregunta por Bienestar o el área de apoyo de tu sede."},{"n":"Fundación Politécnico Minuto de Dios","s":"TecMD","g":2,"alias":"tec md","src":0,"a":["Administración","Ingeniería de sistemas, telemática y afines"],"links":[["Bienestar institucional","https://tecmd.edu.co/bienestar/"]],"note":""},{"n":"Corporación de Educación Tecnológica Colsubsidio – Airbus Group","s":"CET Colsubsidio","g":3,"alias":"tec alianza airbus Colsubsidio Educación Tecnológica Colsubsidio","src":2,"a":[],"links":[["Portal de beneficios","https://cetcolsubsidio.edu.co/noticias/beneficios"]],"note":"Busca Bienestar o tutorías dentro del portal."},{"n":"CESDE (Sede Bogotá)","s":"CESDE","g":3,"alias":"","src":1,"a":["Sistemas","Asistencia administrativa","Asesoría comercial y servicios"],"links":[["Bienestar","https://bienestar.cesde.edu.co/"]],"note":""},{"n":"Kuepa Edutech","s":"Kuepa","g":3,"alias":" Kuepa IETDH","src":1,"a":["Mercadeo y ventas"],"links":[["Portal estudiantil","https://www.kuepa.com/soy-estudiante"]],"note":"Busca Bienestar o tutorías dentro del portal."},{"n":"Instituto Tecnisistemas","s":"Tecnisistemas","g":3,"alias":"","src":1,"a":["Cocina","Auxiliar contable","Enfermería"],"links":[["Consultar sedes","https://institutotecnisistemas.edu.co/sedes"]],"note":"Canal general. Pregunta por Bienestar o el área de apoyo de tu sede."},{"n":"FEE Estudio Empresarial","s":"FEE","g":3,"alias":"","src":1,"a":[],"links":[["Portal estudiantil","https://fee.edu.co/estudiantes/"]],"note":"Busca Bienestar o tutorías dentro del portal."},{"n":"Centro de Educación para el Trabajo Cafam","s":"CET Cafam","g":3,"alias":"","src":1,"a":["Electrónica"],"links":[["Formación técnica laboral","https://www.cafam.com.co/personas/educacion/tecnicos-laborales"]],"note":""}],refUrls=["https://datosabiertos.bogota.gov.co/dataset/beneficiarios-jovenes-a-la-e","https://www.agenciaatenea.gov.co/convocatorias/jovenes-la-e-formacion-para-el-trabajo-convocatoria-1","https://agenciaatenea.gov.co/sites/default/files/2025-08/L30_EP_Lineamiento_Aspirantes_Programa_Jovenes_E_Capitulo_EFT_Primera_Convocatoria_V3.pdf#page=18","https://www.agenciaatenea.gov.co/convocatorias/convocatoria-jovenes-la-e-6-educacion-superior-en-instituciones-privadas","https://www.agenciaatenea.gov.co/convocatorias/convocatoria-jovenes-la-e-6-educacion-superior-en-instituciones-publicas"]
const groupNames=['Todas','Públicas','Privadas','Técnica / ETDH']
let sector=0,dirAll=false
function support(context=false){return `<section class="network"><div class="tag">Canales de apoyo · cobertura por confirmar</div><h2>${context?'¿Te ayudaría otra explicación?':'Apoyo en tu institución'}</h2><p>${context?'Este reto te costó en un intento anterior. Busca una tutoría y lleva tu pregunta. Los enlaces son canales publicados; confirma el servicio con tu sede.':'Encuentra orientación académica o de bienestar en tu institución. Los enlaces son canales publicados; confirma el servicio, los cupos y los horarios con tu sede.'}</p><button class="light" data-onclick="directory()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-search" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m21 21-4.34-4.34" /> <circle cx="11" cy="11" r="8" /> </svg>  Buscar mi institución</button><button class="soft" data-onclick="seek(${context?2:-1})"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-compass" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10" /> <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" /> </svg>  Necesito apoyo</button><small>Despega no envía tus intentos ni tus resultados. El directorio solo abre enlaces públicos; no confirma servicios.</small></section>`}
const norm=v=>String(v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
function secureExternalURL(value){try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:'#'}catch{return '#'}}
const outbound=(u,label)=>`<a href="${esc(secureExternalURL(u))}" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer">${esc(label)} <!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-arrow-up-right" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M7 7h10v10" /> <path d="M7 17 17 7" /> </svg> </a>`
function directory(){let d=el('directory');sector=0;dirAll=false
markup(d).html=`<div class="dirHead"><div class="spread"><span class="tag">Despega · Bogotá y región</span><button class="icon soft" aria-label="Cerrar directorio" data-onclick="el('directory').close()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-x" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M18 6 6 18" /> <path d="m6 6 12 12" /> </svg> </button></div><h2 id="dirTitle">Canales de apoyo institucional</h2><label for="dirQuery">Busca por nombre, sigla o área de estudio</label><div class="row"><input autofocus id="dirQuery" maxlength="100" type="text" inputmode="search" placeholder="Ej. Distrital, IBERO o Derecho" autocomplete="off" data-oninput="dirAll=false;filterDir()"><button class="soft" data-onclick="el('dirQuery').value='';sector=0;dirAll=false;filterDir();el('dirQuery').focus()">Limpiar</button></div><div class="row wrap" id="dirTabs">${groupNames.map((v,i)=>`<button class="chip" data-onclick="sector=${i};dirAll=false;filterDir()">${v} (${institutions.filter(r=>!i||r.g===i).length})</button>`).join('')}</div></div>
<div class="dirBody"><details class="scope"><summary>Fuentes y alcance · 14 dic 2026</summary><p>La selección corresponde al listado de convenios actuales facilitado al proyecto el 14 de diciembre de 2026. Las fuentes públicas de cada ficha documentan antecedentes. Tener un enlace no confirma que el servicio esté abierto, tenga cupos o atienda a tu programa. Confirma servicios, requisitos y horarios con tu sede.</p><p><strong>Cómo leer el estado:</strong> «Enlace institucional» indica que existe una fuente pública; «Canal general» indica un portal o área que puede orientar; «Sin verificar» indica que la apertura o el servicio está pendiente de confirmación.</p><p>La búsqueda por área usa registros históricos. Una coincidencia no confirma que la institución ofrezca ese programa o una monitoría para el tema. Técnica / ETDH agrupa registros adicionales de formación para el trabajo. Las instituciones con beneficiarios se agrupan por sector, aunque también ofrezcan formación técnica.</p>${outbound(refUrls[0],'Datos abiertos de Jóvenes a la E')}${outbound(refUrls[1],'Formación para el trabajo · primera convocatoria')}${outbound(refUrls[3],'Oferta de instituciones privadas · convocatoria 6')}${outbound(refUrls[4],'Oferta de instituciones públicas · convocatoria 6')}</details><p class="dirCount" role="status" id="dirCount"></p><div id="dirRows"></div><details id="dirHelp"><summary>¿No encuentras tu institución o servicio?</summary><p>En el portal de tu institución busca «monitorías», «tutorías» o «Bienestar». Pregunta en la coordinación del programa por la ruta de tu sede. Para verificar participación y oferta, consulta a Atenea.</p>${outbound('https://agenciaatenea.gov.co/convocatorias','Convocatorias de Atenea')}</details><small>La búsqueda funciona sin internet. Abrir un portal externo requiere conexión y no comparte tus respuestas.</small></div>`
openAccessibleDialog(d,el('dirQuery'));filterDir();d.scrollTop=0}
function dirState(r){let note=r.note||'';if(r.links.some(([,url])=>/cafam\.com\.co/i.test(url)))return ['Acceso por confirmar','warn'];if(/Apertura pendiente/i.test(note))return ['Sin verificar','warn'];if(/Canal general|Busca Bienestar/i.test(note))return ['Canal general','general'];return ['Enlace institucional','ok']}
function filterDir(){let query=norm(el('dirQuery').value),terms=query.split(' ').filter(Boolean)
let rs=institutions.filter(r=>!sector||r.g===sector).map(r=>{let name=norm([r.s,r.n,r.alias].join(' ')),areas=norm(r.a.join(' ')),key=name+' '+areas;return {r,score:norm(r.s)===query?0:name.includes(query)?1:2,ok:terms.every(t=>key.includes(t))}}).filter(v=>v.ok).sort((a,b)=>a.score-b.score||a.r.n.localeCompare(b.r.n,'es'))
Array.from(el('dirTabs').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===sector))
el('dirCount').textContent=rs.length?rs.length+' de '+institutions.length+' registros · canales por confirmar · dic 2026':'Sin coincidencias. Prueba otra sigla o elimina el filtro.'
el('dirHelp').open=!rs.length
let shown=dirAll?rs:rs.slice(0,12)
markup(el('dirRows')).html=shown.map(({r,score})=>{let [state,cls]=dirState(r);return `<article class="dirRow"><div class="spread"><span class="tag">${esc(r.s)}</span><span class="status ${cls}">${state}</span></div><small>${groupNames[r.g]}</small><h3>${esc(r.n)}</h3>${score===2?`<small>Área del registro histórico · ${esc(r.a.filter(a=>terms.some(t=>norm(a).includes(t))).slice(0,2).join(' · '))}</small>`:''}<div class="links">${r.links.map(([label,u])=>outbound(u,label)).join('')}</div>${state==='Acceso por confirmar'?'<small>El sitio puede pedir una verificación. Si no abre, busca Formación técnica desde el portal de Cafam.</small>':r.note?`<small>${esc(r.note)}</small>`:''}<details><summary>Ver antecedentes y áreas</summary><p>${r.src===0?'Beneficiarios registrados · 30 sep 2026':'Oferta de formación para el trabajo · 2025'}</p>${outbound(refUrls[r.src],'Consultar fuente histórica')}<p>${r.a.length?esc(r.a.join(' · ')):'Sin área publicada en el corte consultado.'}</p></details></article>`}).join('')+(rs.length>12?`<button class="soft dirMore" data-onclick="dirAll=${!dirAll};filterDir()">${dirAll?'Ver menos':`Ver las ${rs.length} instituciones`}</button>`:'')
markExternalLinks(el('dirRows'));el('directory').scrollTop=0}
function picks(i){return [goals[i],i?'Explicar una idea con mis palabras':'Resolver un problema paso a paso','Practicar sin consultar apuntes']}
function skill(q){if(q.id.startsWith("bio-"))return "Microbiología · Clasificación";if(q.subject)return q.subject+" · "+modes[q.mode];return ['rc-1','rc-3','base0'].includes(q.id)?'Calcular cambios':['rc-2','base1'].includes(q.id)?'Relacionar cantidades':['la-1','base2'].includes(q.id)?'Identificar argumentos':'Interpretar un texto'}
function grouped(qs){return [...new Set(qs.map(skill))].map(k=>`<h2 style="margin-top:20px">${k}</h2>${qs.filter(q=>skill(q)===k).map(q=>`<div class="note"><small>${isNew(q)?'Nueva · sin valorar':(due(q)<=Date.now()?'Disponible · ':'')+stamp(due(q))}</small>${q.tema||q.pregunta}</div>`).join('')}`).join('')}
function reviewCard(q){const c=s.cards[q.id];return c?{...c,due:new Date(c.due),last_review:c.last_review?new Date(c.last_review):undefined}:FSRS.createEmptyCard()}
function focusPage(){let a=s.active;if(!a)return freeFocus()
if(a.index>=a.ids.length)return finish()
 const validIds=new Set(all.map(row=>row.id))
 const current=a.ids[a.index]
 if(!validIds.has(current)){
  a.ids=a.ids.slice(0,a.index).concat(a.ids.slice(a.index).filter(id=>validIds.has(id)))
  save()
  if(a.index>=a.ids.length)return finish()
 }
 let q=all.find(x=>x.id===a.ids[a.index]),c=reviewCard(q),now=new Date()

options=[1,2,3,4].map(r=>scheduler.next({...c,due:new Date(c.due),last_review:c.last_review?new Date(c.last_review):undefined},now,r).card)
return `<div class="studio practice">${panel(a)}<section class="box" id="relax" ${a.rest?'':'hidden'}><h1>Un momento para ti</h1><p>Descansa la vista. Tu respuesta está guardada y puedes volver cuando quieras.</p></section><section id="task" class="box" ${a.rest?'hidden':''}>${a.show?'':message()}<p class="tag">Paso 2 de 3 · Responde de memoria</p><div class="spread"><span class="tag">${names[routeOf(q)]}</span><small>Pregunta ${a.index+1} de ${a.ids.length}</small></div>${bar(a.index+1,a.ids.length,'Avance de la sesión')}<h1 class="question">${q.pregunta}</h1>${q.subject?`<p>${hints[q.mode]}</p>`:""}
${a.hint?`<div class="note"><strong>Pista</strong><p>${q.pista}</p></div>`:''}<label for="answer">${a.ctx===2?'Modo rápido · Una palabra, idea o fórmula':'Responde de memoria'}</label><textarea id="answer" maxlength="6000" ${a.show?'readonly':''} placeholder="Escribe lo que recuerdes…" data-oninput="this.setCustomValidity('');s.active.text=this.value;save()">${esc(a.text)}</textarea>
${a.ctx===2?'':a.show?(a.explain?`<div class="note">${esc(a.explain)}</div>`:''):`<details class="mini" ${a.explain?'open':''}><summary>Explícaselo a un compañero · opcional</summary><textarea aria-label="Explicación en tus palabras" data-oninput="s.active.explain=this.value;save()">${esc(a.explain)}</textarea></details><div class="mini"><div class="label">¿Qué confianza tienes en tu respuesta?</div><div class="row wrap">${['Baja','Media','Alta'].map(v=>`<button class="chip" aria-pressed="${a.conf===v}" data-onclick="s.active.conf=this.textContent;save();for(let b of this.parentNode.children)b.setAttribute('aria-pressed',b===this)">${v}</button>`).join('')}</div></div>`}
${a.show&&!q.explicacion?`<div class="note" id="solution" tabindex="-1"><strong>Completa tu referencia</strong><p>Consulta tus apuntes y escribe la solución antes de valorar tu intento.</p><textarea aria-label="Explicación de referencia" id="reference" maxlength="12000" data-oninput="s.active.reference=this.value;save()" required>${esc(a.reference)}</textarea><button class="primary" data-onclick="addReference()">Guardar referencia</button></div>`:a.show?`<div id="solution" tabindex="-1" class="note green"><strong>Compara tu respuesta</strong><p>${q.explicacion}</p>${q.fuente?'<small>Fuente · '+q.fuente+'</small>':''}${validFragment(q.fragmento)?'<p><button type="button" class="soft" data-onclick="showQuestionSource()">Ver fragmento original</button></p>':''}</div><section class="note selfCheck"><h3>Autoevaluación rápida</h3><ul><li>¿Usé la idea o el método correcto?</li><li>¿Puedo explicarlo con mis palabras?</li></ul></section>${q.id.startsWith('bio-')?sourceLink:''}${s.hard?.[q.id]?support(true):''}<h2>¿Cómo te fue?</h2><p>Valora cuánto recordaste. Debajo de cada opción verás cuándo podrías volver a repasar.</p><div class="grid rates">${['Olvidé','Me costó','Bien','Fácil'].map((t,j)=>`<button class="soft" data-onclick="rate(${j})">${t} · ${duration(options[j].due)}<small>${stamp(options[j].due)}</small></button>`).join('')}</div>`:`<div class="spread answerActions"><button data-onclick="s.active.hint=!s.active.hint;s.active.usedHint||=s.active.hint;go(1);el('task').scrollIntoView()"><!-- @license lucide-static v1.91.0 - ISC --> <svg aria-hidden="true" class="lucide lucide-lightbulb" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" /> <path d="M9 18h6" /> <path d="M10 22h4" /> </svg>  ${a.hint?'Ocultar pista':'Pedir pista'}</button><button class="primary" data-onclick="reveal()">Comparar con explicación</button><button class="soft" data-onclick="s.active.skipped=!el('answer').value.trim();s.active.text=s.active.skipped?'No lo recuerdo':el('answer').value.trim();reveal()">No lo recuerdo</button></div>`}
${!a.show&&!a.feedback?`<details class="why"><summary>Por qué responder de memoria</summary>${pill('intentar')}</details>`:''}<details class="why"><summary>Mi meta</summary>${esc(a.goal)}</details><button style="margin:20px auto 0" data-onclick="go(5)">Cerrar sesión de estudio</button></section></div>`}
function reveal(){if(!s.active||s.active.show)return;if(!s.active.text?.trim()){el('answer').setCustomValidity('Escribe primero una idea o un número.');el('answer').reportValidity();return}s.active.show=true;go(1);el('solution')?.focus()}
function rate(j){
let a=s.active,id=a?.ids[a.index],q=all.find(item=>item.id===id)
if(!a?.show||!q?.explicacion||!Number.isInteger(j)||j<0||j>3)return
const c=reviewCard(q),now=new Date()
const card=scheduler.next(c,now,j+1).card
recordPractice(a,j)
if(a.conf)(s.confLog??=[]).push({id,conf:a.conf,ok:j>=2,date:Date.now()}),s.confLog=s.confLog.slice(-300)
a.index++;(a.results??=[]).push({id,j});s.retry=(s.retry||[]).filter(x=>x!==id);s.attempts??={};if(j<2)s.attempts[id]=a.text;else delete s.attempts[id];s.cards[id]=card;s.hard??={};s.wins??={};if(j<2)s.hard[id]=true;if(j>=2&&s.hard[id]){s.wins[id]=Date.now();delete s.hard[id]}
a.feedback=j<2?(a.conf==='Alta'?'Tenías mucha confianza en tu respuesta. ':' '):'';a.conf=a.text=a.explain='';a.show=a.hint=a.usedHint=a.skipped=false;delete a.reference;go(a.index===a.ids.length?5:1);if(innerWidth<=760)el('task')?.scrollIntoView()}
function finish(){
 const active=s.active
 if(!active)return dashboard()
 const pending=(active.results||[]).filter(result=>result.j<2).length
 const left=Math.max(0,active.ids.length-active.index)
 const label=active.index===1?'pregunta valorada':'preguntas valoradas'
 return `<section class="box"><p class="tag">Paso 3 de 3</p><h1>Cierra tu sesión</h1>
 <p role="status">${active.index} ${label} de ${active.ids.length}. ${left?'Las preguntas sin responder seguirán en Repaso según su fecha.':''}</p>
 ${pending?`<p class="note">${pending===1?'Una pregunta para reforzar':pending+' preguntas para reforzar'}. Consulta tus intentos en Avance.</p>`:''}
 <label for="learn">Esto ya lo puedo explicar</label>
 <textarea id="learn" maxlength="6000" data-oninput="s.active.learn=this.value;save()">${esc(active.learn)}</textarea>
 <label for="next">Esto practicaré después</label>
 <input id="next" maxlength="140" data-oninput="s.active.next=this.value;save()" value="${esc(active.next??(pending?'Revisar mis dudas en Avance':goals[active.i]))}" aria-describedby="nextHelp">
 <p id="nextHelp"><small>Tu próxima acción quedará en el botón «Retomar mi plan» de Inicio.</small></p>
 <div class="spread space"><button class="primary" data-onclick="complete()">Guardar cierre y volver a Inicio</button>${left?'<button data-onclick="go(1)">Seguir practicando</button>':''}</div></section>`
}
function preservePending(a){if(!a||!Array.isArray(a.ids))return;s.retry??=[];for(let id of a.ids.slice(Math.max(0,+a.index||0))){if(!s.cards[id]&&!s.retry.includes(id))s.retry.push(id)}}
function complete(){let a=s.active;if(!a)return go(0);preservePending(a);s.history??=[];s.history.unshift({i:a.i,goal:a.goal,next:a.next?.trim()||el('next')?.value.trim()||goals[a.i],learn:a.learn,count:a.index,results:a.results,date:Date.now()});delete s.active;go(0)}
let selectedReview=null
function isExampleMatter(index){return index<3||/^Ejemplo\s*·/i.test(names[index]||'')}
function ownQuestions(){return all.filter(q=>!isExampleMatter(routeOf(q)))}
function reviewScope(){
 const personal=ownQuestions()
 return selectedReview===null?personal:lists[selectedReview]||[]
}
function review(){
 const scope=reviewScope()
 const ids=new Set(scope.map(q=>q.id)),dueItems=readyDue().filter(q=>ids.has(q.id)),newItems=readyNew().filter(q=>ids.has(q.id))
 const future=scope.filter(q=>!available(q)&&due(q)>Date.now()).sort((a,b)=>due(a)-due(b))
 const group=(label,items,summary,showDate=false)=>`<details class="reviewGroup"><summary>${label} <span>${items.length}</span></summary><p>${summary}</p><ul>${items.slice(0,50).map(q=>`<li>${showDate?'<small>'+stamp(due(q))+'</small> ':''}${q.tema||q.pregunta}</li>`).join('')}</ul>${items.length>50?'<small>Se muestran las primeras 50 preguntas.</small>':''}</details>`
 return `<section class="box reviewPage"><h1>Repaso</h1><p>Elige tu materia. Responde primero de memoria y después revisa la explicación.</p>
 <label for="reviewSubject">Materia</label><select id="reviewSubject" data-onchange="selectedReview=this.value===''?null:Number(this.value);go(2);el('reviewSubject').focus()"><option value="">Mis materias</option>${matterOptions(selectedReview)}</select>
 <div class="row wrap reviewActions">${s.active?'<button class="soft" data-onclick="go(1)">Retomar sesión</button>':''}${dueItems.length?'<button class="primary" data-onclick="startReview(false)">Repasar lo de hoy</button>':''}${newItems.length?'<button class="'+(dueItems.length?'soft':'primary')+'" data-onclick="startReview(true)">Practicar preguntas nuevas</button>':''} <button class="soft" data-onclick="openReading()">Leer mis apuntes</button></div>
 ${!scope.length?'<p class="note">Aún no tienes preguntas de esta materia. Añade tus apuntes o elige un tema de ejemplo en el selector.</p><button class="soft" data-onclick="go(7)">Ir a Estudiar</button>':!dueItems.length&&!newItems.length?'<p class="note">Estás al día con esta materia.</p>':''}
 ${gameInvite(true,scope.some(q=>!isExampleMatter(routeOf(q))&&available(q)&&q.explicacion))}
 ${group('Para hoy',dueItems,'Repasos vencidos y preguntas que dejaste pendientes al cerrar una sesión.')}
 ${group('Nuevas',newItems,'Preguntas que puedes intentar por primera vez.')}
 ${group('Próximos repasos',future,'Estas preguntas se habilitarán en la fecha indicada.',true)}${teacherPanel()}</section>`
}
function matterOptions(selected){
 const option=(name,i)=>'<option value="'+i+'" '+(selected===i?'selected':'')+'>'+name+'</option>'
 const options=names.map((name,i)=>({name,i})),personal=options.filter(({i})=>!isExampleMatter(i)),examples=options.filter(({i})=>isExampleMatter(i))
 return (personal.length?'<optgroup label="Mis materias">'+personal.map(({name,i})=>option(name,i)).join('')+'</optgroup>':'')+'<optgroup label="Ejemplos de demostración">'+examples.map(({name,i})=>option(i<3?name+' · ejemplo':name,i)).join('')+'</optgroup>'
}
function startReview(newOnly){
 const ids=new Set(reviewScope().map(q=>q.id))
 const cards=(newOnly?readyNew():readyDue()).filter(q=>ids.has(q.id))
 if(cards.length)start(true,cards)
}

function calibration(){
 const log=asArray(s.confLog)
 if(log.length<3)return''
 const rows=['Baja','Media','Alta'].map(l=>{const g=log.filter(x=>x.conf===l);return{l,n:g.length,ok:g.filter(x=>x.ok).length}})
 const high=rows[2],low=rows[0]
 let read
 if(high.n>=3&&high.ok/high.n<.6)read='Sueles marcar «Alta» aunque la respuesta no quede completa: antes de comparar, explica el procedimiento en una línea.'
 else if(low.n>=3&&low.ok/low.n>.75)read='Cuando marcas «Baja» casi siempre aciertas: puedes confiar más en tu primer intento.'
 else if(high.n>=3&&high.ok/high.n>=.75)read='Tu confianza «Alta» coincide con tus aciertos: ya distingues lo que dominas.'
 else read='Tus marcas de confianza y tus valoraciones todavía no coinciden mucho. Sigue marcando antes de comparar.'
 return `<details class="reviewGroup" open><summary>Tu confianza <span>${log.length}</span></summary><p>${log.length===1?'Reto con marca previa':'Retos con marca previa'}, guardados en este navegador. Compara lo que esperabas con cómo te fue.</p><div class="grid rates calib">${rows.map(x=>`<div class="soft"><strong>${x.l}</strong><b>${x.ok} de ${x.n}</b><small>${x.n?Math.round(x.ok/x.n*100):0}% acertaste</small></div>`).join('')}</div><p>${read}</p></details>`
}
function progress(){
 const personal=ownQuestions(),personalIds=new Set(personal.map(q=>q.id))
 const practiced=personal.filter(q=>s.cards[q.id]?.reps>0)
 const sessions=s.history.filter(h=>!isExampleMatter(h.i)||(h.results||[]).some(r=>personalIds.has(r?.id)))
 const future=practiced.filter(q=>due(q)>Date.now()).sort((a,b)=>due(a)-due(b))
 const pending=personal.filter(q=>isDue(q)||isRetry(q)).length
 const wins=practiced.filter(q=>s.wins?.[q.id])
 const examples=s.history.filter(h=>!sessions.includes(h))
 const reflections=items=>items.map(h=>`<article class="note"><small>${stamp(h.date)} · ${Number(h.count)||0} preguntas valoradas</small><strong>${esc(h.goal)}</strong>${h.learn?'<p>'+esc(h.learn)+'</p>':''}<p>Siguiente paso · ${esc(h.next)}</p></article>`).join('')
 return `<section class="box advancePage"><h1>Mi avance</h1><p>Consulta lo que hiciste con tus propias materias.</p>
 <div class="row wrap progressSummary"><span>${sessions.length} sesiones cerradas</span><span>${practiced.length} de ${personal.length} preguntas valoradas</span><span>${pending} para repasar hoy</span></div>
 ${future.length?`<p class="note"><strong>Próximo repaso</strong><br>${stamp(due(future[0]))} · ${names[routeOf(future[0])]}</p>`:''}
 ${s.active?'<button class="primary" data-onclick="go(1)">Retomar sesión abierta</button>':''}
 ${personal.length?`<h2>Mis materias</h2>${lists.map((qs,i)=>({qs,i})).filter(({i})=>!isExampleMatter(i)).map(({qs,i})=>{const count=qs.filter(q=>s.cards[q.id]?.reps>0).length;return `<div class="note"><strong>${names[i]}</strong><p>${count} de ${qs.length} preguntas valoradas</p>${qs.length?bar(count,qs.length,'Preguntas valoradas en '+names[i]):''}</div>`}).join('')}`:'<p class="note">Aún no tienes preguntas propias. Añade apuntes y guarda tus primeras preguntas para ver tu avance.</p><button class="soft" data-onclick="go(7)">Ir a Estudiar</button>'}
 ${asArray(s.freeHistory).length?`<details class="reviewGroup" open><summary>Bloques de Focus libre <span>${s.freeHistory.length}</span></summary>${s.freeHistory.slice(0,10).map(block=>`<p>${stamp(block.date)} · ${block.elapsed<60000?'Menos de 1 minuto':Math.floor(block.elapsed/60000)+' min'} registrados</p>`).join('')}</details>`:''}
 ${calibration()}
 <h2>Mi bitácora</h2>${sessions.length?reflections(sessions):'<p>Al cerrar una sesión, puedes guardar qué entendiste y qué harás después.</p>'}
 ${examples.length?`<details class="reviewGroup"><summary>Prácticas con ejemplos <span>${examples.length}</span></summary>${reflections(examples)}</details>`:''}
 <details class="reviewGroup"><summary>Dudas para tutoría</summary>${tutor()}</details>
 <details class="reviewGroup"><summary>Preguntas que recordaste mejor <span>${wins.length}</span></summary>${wins.map(q=>`<div class="note green">${q.tema||q.pregunta}<small>${stamp(s.wins[q.id])}</small></div>`).join('')}</details>
 <details class="reviewGroup"><summary>Notas rápidas</summary>${parking()}</details>
 <details class="reviewGroup"><summary>Apoyo institucional</summary>${followCard()}${support()}<button class="soft" data-onclick="go(11)">Explorar carreras y buscar fuentes</button></details>
 <details class="reviewGroup"><summary>¿Dónde se guarda?</summary><p>${shared||storageMode==='session'?'Modo temporal. El avance puede perderse al cerrar la ventana.':storageMode==='memory'?'Este navegador bloqueó el guardado. Si cierras la página, se pierde el avance.':'Tu avance se guarda en este navegador. Abre el mismo archivo desde la misma ubicación y usa el mismo perfil para continuar.'}</p><p>${location.protocol==='file:'?'Mover el HTML, cambiar de navegador o borrar sus datos puede ocultar el avance. ':''}Puedes descargar una copia para conservar una constancia.</p><button class="soft" data-onclick="exportData()">Descargar mi registro</button></details></section>`
}
function pauseFree(){if(s.block?.end){s.block.left=remaining(s.block);s.block.end=0}}
function helpOnce(n){if(n===1)return;let k=n===1&&s.active?'practice':n,txt={practice:'Escribe tu intento antes de comparar. Usa la pista si te atascas.',7:'Revisa cada reto antes de guardarlo. Puedes editar las preguntas y las soluciones.',2:'Las fechas se ajustan con cada valoración. Los retos disponibles aparecen primero.',3:'Aquí podrás retomar las dificultades y consultar tus reflexiones.'}[k];if(!txt||s.seen?.[k])return;let target=k==='practice'?el('task'):main.querySelector('.box');if(!target)return;insertMarkup(target,'afterbegin',`<div class="note spread" style="font-size:14px;margin-top:0"><span>${txt}</span><button class="soft" data-onclick="s.seen??={};s.seen['${k}']=true;save();this.parentNode.remove()">Entendido</button></div>`)}

const modes=['Conceptos y procesos','Lectura y argumentación','Resolución y método'],hints=['Relaciona el concepto con su función o causa.','Identifica la idea central y piensa en un ejemplo.','Elige una estrategia y justifica cada paso antes de calcular.']
function hydrate(){migrate();lists.length=names.length=goals.length=2;lists.push(bio);names.push('Microbiología');goals.push('Distinguir bacterias, levaduras y virus');for(const [routeIndex,r] of (s.routes||[]).entries()){
 const mode=[0,1,2].includes(r.mode)?r.mode:0
 names.push(esc(r.name));goals.push('Practicar '+r.name)
 lists.push(r.rows.map((x,rowIndex)=>({...x,id:typeof x.id==='string'&&x.id?x.id:'legacy-'+routeIndex+'-'+rowIndex,mode,subject:esc(r.name),tema:esc(x.tema),pregunta:esc(x.pregunta),explicacion:esc(x.explicacion),fuente:esc(x.fuente),pista:esc(x.pista||hints[mode])})))
}all.splice(0,all.length,...lists.flat());for(let q of all)if(!q.explicacion&&s.refs?.[q.id])q.explicacion=esc(s.refs[q.id])}
const routeOf=q=>lists.findIndex(l=>l.includes(q))
function available(q){return isRetry(q)||isDue(q)||isNew(q)}
function shortPractice(){if(s.active)return go(1);prepare(lists.length-1);draft.limit=2;draft.ctx=2;draft.min=10;draft.goal='Practicar '+(draft.i===2?'Microbiología':s.routes[draft.i-3].name)+' en diez minutos';go(4)}
function hardPractice(){if(s.active)return go(1);let qs=all.filter(q=>s.hard?.[q.id]&&available(q)).sort((a,b)=>due(a)-due(b)).slice(0,3);if(!qs.length)return go(2);pauseFree();s.active={i:routeOf(qs[0]),ids:qs.map(q=>q.id),index:0,goal:'Revisar mis dificultades',rev:true,min:5,end:Date.now()+300000};go(1)}
let staged=[],method=0
const readingCriteria=[
 ['Propósito del documento','¿Qué quiere explicar, demostrar o pedir el autor?',/\b(?:objetivo(?:s)?|proposito|finalidad|se busca|pretende|consigna)\b/],
 ['Tema e idea central','¿De qué trata el texto y qué dice sobre ese tema?',/\b(?:idea (?:central|principal)|tesis|argumento central|tema central|la conclusion (?:principal|central))\b/],
 ['Evidencia','¿Qué dato, ejemplo, fuente o razonamiento sostiene esa idea?',/\b(?:datos|muestra|participantes|estudio|segun|resultados|evidencia|ejemplo|medicion)\b/],
 ['Límites e inferencias','¿Qué falta por comprobar? ¿Qué interpretación va más allá del texto?',/\b(?:limitacion(?:es)?|limite(?:s)?|no (?:permite|demuestra|prueba)|no se puede|incertidumbre|supuesto(?:s)?|confusor(?:es)?)\b/]
]
function readingFragments(text){
 return text.split(/\r?\n+/).flatMap((part,index)=>part.trim().split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÜÑ¿])/).map(quote=>({quote:quote.trim(),paragraph:index+1}))).filter(item=>item.quote.length)
}
function showReadingGuide(fromDraft=false){
 const source=fromDraft?el('raw').value:reading?.text||''
 const area=el('readingGuide')
 if(!source.trim()){area.textContent='Pega o sube un documento para analizarlo.';el('raw')?.focus();return}
 const fragments=readingFragments(source)
 area.replaceChildren()
 const heading=document.createElement('h2');heading.textContent='Guía para analizar el documento';heading.tabIndex=-1;area.append(heading)
 const intro=document.createElement('p');intro.textContent='Los fragmentos son pistas tomadas de tu texto. Comprueba el párrafo original y redacta tu interpretación.';area.append(intro)
 for(const [title,question,pattern] of readingCriteria){
  const section=document.createElement('section'),label=document.createElement('h3'),prompt=document.createElement('p')
  label.textContent=title;prompt.textContent=question;section.append(label,prompt)
  const explicitHeading={
   'Propósito del documento':/^(?:objetivos?|proposito|finalidad|consigna)\s*[:—–-]/,
   'Tema e idea central':/^(?:idea central|idea principal|tesis|tema central)\s*[:—–-]/,
   'Evidencia':/^(?:evidencia|datos|resultados|hallazgos|fuentes?)\s*[:—–-]/,
   'Límites e inferencias':/^(?:limitaciones?|limites?|incertidumbre|supuestos?)\s*[:—–-]/
  }[title]
  const hit=fragments.find(item=>explicitHeading.test(item.quote.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase()))||
   fragments.find(item=>pattern.test(norm(item.quote)))
  const excerpt=document.createElement(hit?'blockquote':'small')
  if(hit){const cite=document.createElement('cite');cite.textContent='Párrafo '+hit.paragraph+' · posible pista';excerpt.append(cite,document.createTextNode(hit.quote.slice(0,520)+(hit.quote.length>520?'…':'')))}
  else excerpt.textContent='Sin pista explícita detectada. Relee el documento y anota lo que puedas justificar.'
  section.append(excerpt)
  if(hit){
   const create=document.createElement('button');create.type='button';create.className='soft';create.textContent='Crear pregunta desde este fragmento';
   create.addEventListener('click',()=>questionFromFragment(question,hit,fromDraft));section.append(create)
  }
  area.append(section)
 }
 const transfer=document.createElement('section')
 markup(transfer).html='<h3>Comprueba qué aprendiste</h3><p>Sin mirar, explica la idea con tus palabras. Señala un dato que la sostenga y aplícala a un caso nuevo. Después contrasta tu explicación con el texto.</p><p><strong>Antes de citar:</strong> comprueba quién escribió el documento, cuándo, para quién y si cita sus fuentes.</p>'
 area.append(transfer);heading.focus()
}
function questionFromFragment(question, hit, fromDraft){
 const name=(fromDraft?el('subject').value.trim():reading?.name)||'Apuntes sin título'
 if(!fromDraft&&!prepareFromReading())return
 if(el('item0'))staged=staged.map((_,i)=>({...readFields(i),hidden:el('item'+i).hidden})).filter(row=>!row.hidden)
 else staged=[]
 if(staged.length>=50)return fail('Guarda las preguntas en revisión antes de añadir otra.')
 const fragmento={documento:name.slice(0,70),parrafo:hit.paragraph,cita:hit.quote.slice(0,12000)}
 staged.push({pregunta:question,explicacion:fragmento.cita,pista:'',fuente:fragmento.documento+' · párrafo '+fragmento.parrafo,fragmento})
 renderPreview(false)
 el('q'+(staged.length-1)).focus()
}
function validFragment(fragment){
 return fragment&&typeof fragment.documento==='string'&&fragment.documento.trim()&&fragment.documento.length<=70&&
  Number.isSafeInteger(fragment.parrafo)&&fragment.parrafo>0&&typeof fragment.cita==='string'&&
  Boolean(fragment.cita.trim())&&fragment.cita.length<=12000
}
function showQuestionSource(){
 const active=s.active
 const card=active?.show?all.find(q=>q.id===active.ids[active.index]):null
 if(!validFragment(card?.fragmento))return
 const {documento,parrafo,cita}=card.fragmento
 const original=asArray(s.materials).find(item=>item.name===documento&&item.text.includes(cita))
 const dialog=document.createElement('dialog'),heading=document.createElement('h2'),close=document.createElement('button')
 dialog.className='questionSource'
 heading.id='questionSourceTitle';heading.textContent=documento
 dialog.setAttribute('aria-labelledby',heading.id)
 const label=document.createElement('p')
 label.textContent=original?'Párrafo '+parrafo+' en los apuntes de origen':'Fragmento guardado · párrafo '+parrafo+' del documento de origen'
 const quote=document.createElement('blockquote');quote.textContent=cita
 dialog.append(heading,label,quote)
 if(original){
  const details=document.createElement('details'),summary=document.createElement('summary'),text=document.createElement('div')
  summary.textContent='Leer el documento completo';text.className='sourceDocument'
  const at=original.text.indexOf(cita),mark=document.createElement('mark');mark.textContent=cita
  text.append(document.createTextNode(original.text.slice(0,at)),mark,document.createTextNode(original.text.slice(at+cita.length)))
  details.append(summary,text);dialog.append(details)
 }
 close.type='button';close.className='soft';close.textContent='Volver al repaso'
 close.addEventListener('click',()=>dialog.close())
 dialog.addEventListener('close',()=>dialog.remove(),{once:true})
 heading.tabIndex=-1;dialog.append(close);document.body.append(dialog);openAccessibleDialog(dialog,heading)
}
function creator(){method=0;staged=[];return `<section class="box setup studyEntry">
<h1>¿Qué quieres estudiar?</h1><p>Pega tus apuntes o sube un archivo. Puedes leerlos, buscar una idea o preparar preguntas.</p>
<div class="row wrap"><button class="soft" data-onclick="el('raw').focus()">Pegar texto</button><button class="soft" data-onclick="openStudyQuestion()">Buscar en mis apuntes</button><button class="soft" data-onclick="openReading()">Leer apuntes guardados</button><button class="soft" data-onclick="demoNotes()">Probar con un ejemplo</button></div>
<label for="subject">Tema <small>· obligatorio para guardar o preparar preguntas</small></label><input id="subject" maxlength="70" list="subjects" placeholder="Ej. Psicología clínica" data-onchange="fillMode()"><datalist id="subjects">${names.slice(3).map(n=>`<option value="${n}"></option>`).join('')}</datalist>
<div id="kind0">${desk()}<label for="raw">Tus apuntes</label><textarea id="raw" maxlength="90000" data-oninput="refreshDesk()" placeholder="Pega el texto o sube un archivo para extraerlo aquí."></textarea><p class="note" id="exampleLabel" ${exampleDraft?'':'hidden'}><strong>Ejemplo de demostración.</strong> Este texto breve muestra cómo usar Despega. Puedes reemplazarlo por tus apuntes de cualquier materia. <button class="soft" type="button" data-onclick="wipeDesk()">Quitar ejemplo</button></p>
<div class="studyNext"><h2>Usa tus apuntes</h2><div class="row wrap"><button class="soft" data-onclick="showReadingGuide(true)">Analizar el documento</button><button class="primary" data-onclick="previewRows()">Preparar preguntas</button><button class="soft" data-onclick="openReading(true)">Leer ahora</button><button class="soft" data-onclick="saveReading()">Guardar apuntes</button></div><small>Si quieres volver a este texto después, pulsa «Guardar apuntes». El borrador se pierde al recargar.</small><p id="materialStatus" role="status"></p></div><div id="readingGuide" class="readingGuide"></div>${coach()}</div>
<details class="studyMore"><summary>Más opciones de estudio</summary>
<div class="row wrap">${['Mis apuntes','Pregunta manual','Preguntas para mañana','Importar CSV o JSON'].map((x,i)=>`<button class="chip" data-kind="${i}" aria-pressed="${i===0}" data-onclick="switchKind(${i})">${x}</button>`).join('')}</div>
<label for="mode">Tipo de preguntas</label><select id="mode" data-onchange="el('suggest').textContent=hints[this.value]">${modes.map((m,i)=>`<option value="${i}">${m}</option>`).join('')}</select><small id="suggest">${hints[0]}</small>
<div id="kind1" hidden>${fields('manual')}</div>
<div id="kind2" hidden><p>Estas preguntas estarán disponibles mañana. Puedes completar las respuestas al repasarlas.</p>${[1,2].map(i=>`<label for="exit${i}">Pregunta ${i}</label><input id="exit${i}" maxlength="600">`).join('')}</div>
<div id="kind3" hidden><label for="file">Archivo JSON o CSV</label><input type="file" accept=".json,.csv" id="file"><small>El paquete docente trae su materia. Si importas una lista sencilla, indica el tema y usa las columnas pregunta, explicacion, pista y fuente (las dos últimas son opcionales).</small><button class="soft" data-onclick="sample()">Descargar CSV de ejemplo</button></div>
<button hidden id="prepareExtra" class="primary" data-onclick="previewRows()">Preparar retos</button></details>
<div id="err" role="alert"></div><div id="preview"></div></section>`}
let draftQuestion='',reading=null
function openStudyQuestion(){
 if(view!==7)go(7)
 if(method!==0)switchKind(0)
 el('askPanel').open=true;el('askNotes').focus()
}
function currentMaterial(){return {name:el('subject').value.trim(),text:el('raw').value.trim()}}
function saveReading(){
 const material=currentMaterial(),status=el('materialStatus')
 if(!material.text){status.textContent='Primero pega tus apuntes o sube un archivo.';el('raw').focus();return}
 if(!material.name){status.textContent='Escribe un tema para encontrar tus apuntes después.';el('subject').focus();return}
 const old=asArray(s.materials),index=old.findIndex(x=>x.name.toLowerCase()===material.name.toLowerCase())
 const entries=old.slice()
 if(index<0&&entries.length>=20){status.textContent='Hay 20 apuntes guardados. Borra uno para guardar otro.';return}
 if(index>=0&&old[index].text!==material.text&&!confirm('¿Actualizar los apuntes guardados de este tema?'))return
 if(index<0)entries.unshift(material);else entries[index]=material
 s.materials=entries
 if(!save()){s.materials=old;status.textContent='No se pudo guardar. Conserva una copia del texto.';return}
 status.textContent=storageMode==='persistent'?'Apuntes guardados en este navegador.':'Apuntes guardados solo en esta pestaña.'
}
function openReading(fromDraft=false){
 reading=fromDraft?currentMaterial():null
 if(fromDraft&&!reading.text){el('materialStatus').textContent='Pega texto o sube un archivo primero.';el('raw').focus();return}
 go(10)
}
function chooseReading(index){reading=asArray(s.materials)[index]||null;go(10)}
function removeReading(index){
 if(!asArray(s.materials)[index]||!confirm('¿Borrar estos apuntes guardados?'))return
 const before=s.materials
 s.materials=before.filter((_,i)=>i!==index)
 if(!save()){s.materials=before;return}
 reading=null;go(10)
}
function prepareFromReading(){
 if(!reading)return
 const material=reading
 if(studyDraft?.fields.raw?.trim()&&studyDraft.fields.raw.trim()!==material.text&&!confirm('¿Abrir estos apuntes en el editor? Se reemplazará el borrador actual.'))return
 go(7);switchKind(0);el('subject').value=material.name;el('raw').value=material.text;fillMode();refreshDesk();el('raw').focus();return true
}
function readingPage(){
 const entries=asArray(s.materials)
 return `<section class="box readingPage"><h1>${reading?esc(reading.name||'Lectura de apuntes'):'Mis apuntes'}</h1>
 ${reading?`<div class="row wrap"><button class="soft" data-onclick="openReading()">Todos mis apuntes</button><button class="primary" data-onclick="prepareFromReading()">Preparar preguntas con este texto</button><button class="soft" data-onclick="go(1)">${s.active?'Retomar Focus':'Abrir Focus'}</button></div><button class="soft" data-onclick="showReadingGuide()">Analizar el documento</button><div id="readingGuide" class="readingGuide"></div><article class="readingText">${esc(reading.text)}</article>`:
 `<p>${entries.length?'Elige un tema para abrir sus apuntes.':'Aún no has guardado apuntes. Añade material y pulsa «Guardar apuntes» para encontrarlo aquí.'}</p>${entries.map((item,i)=>`<div class="note spread"><button class="soft" data-onclick="chooseReading(${i})">${esc(item.name)}</button><button aria-label="Borrar apuntes de ${esc(item.name)}" data-onclick="removeReading(${i})">Borrar</button></div>`).join('')}<button class="primary" data-onclick="go(7)">Añadir material</button>`}
 </section>`}

function demoNotes(){if(method!==0)switchKind(0);if(el('raw').value.trim()&&!confirm('¿Sustituir el texto por el ejemplo?'))return;exampleDraft=true;el('exampleLabel').hidden=false;el('subject').value='Ejemplo · Microbiología';el('mode').value=0;el('mode').dispatchEvent(new Event('change',{bubbles:true}));el('raw').value='Las bacterias son células procariotas. Las levaduras son hongos unicelulares. Los virus son entidades acelulares.';refreshDesk();el('raw').focus()}
function fields(id,v={}){return `<label for="q${id}">Pregunta o problema</label><textarea id="q${id}">${esc(v.pregunta)}</textarea><label for="p${id}">Pista opcional</label><input id="p${id}" value="${esc(v.pista)}"><label for="a${id}">Explicación de referencia</label><textarea id="a${id}">${esc(v.explicacion)}</textarea><label for="f${id}">Fuente opcional</label><input id="f${id}" maxlength="500" value="${esc(v.fuente)}" placeholder="Documento, página o enlace">`}
function switchKind(i){method=i;el('prepareExtra').hidden=i===0;if(i)el('prepareExtra').closest('details').open=true;document.querySelectorAll('[data-kind]').forEach((b,j)=>{b.setAttribute('aria-pressed',i===j);el('kind'+j).hidden=i!==j});markup(el('preview')).html=el('err').textContent=''}
function fillMode(){let r=(s.routes||[]).find(r=>normalizedKey(r.name)===normalizedKey(el('subject').value));if(r){el('mode').value=r.mode;el('mode').dispatchEvent(new Event('change',{bubbles:true}))}}
function sample(){let a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent('pregunta,explicacion,pista\n¿Cuánto es 3x si x vale 4?,12,Multiplica 3 por 4');a.download='Retos.csv';a.click()}
function extract(t,m){return t.trim().replace(/:\s*\n(?:[-•*]\s*[^\n]+\n?)+/g,x=>x.trim().replace(/\n[-•*]\s*/g,' ')).split(/\n+|(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚ¿])/).map(x=>x.trim()).filter(Boolean).map((x,i)=>smartQuestion(x,m,i))}
function csv(t){let out=Papa.parse(t,{header:true,skipEmptyLines:'greedy',delimitersToGuess:[',',';','\t'],transformHeader:x=>x.trim().toLowerCase().replace('ó','o')});if(out.errors.length)throw Error('CSV');return out.data}

function readFields(id){return {pregunta:el('q'+id).value.trim(),pista:el('p'+id).value.trim(),explicacion:el('a'+id).value.trim(),fuente:el('f'+id)?.value.trim()||'',...(validFragment(staged[id]?.fragmento)?{fragmento:staged[id].fragmento}:{})}}
function fail(msg){el('err').textContent=msg;el('err').scrollIntoView({block:'center'})}
const teacherFormat='despega-paquete-docente'
const teacherLimits={rows:500,bytes:2000000}
function normalizedKey(value){return value.normalize('NFC').trim().replace(/\s+/gu,' ').toLocaleLowerCase('es')}
function contentFields(value){
 return {pregunta:value.pregunta,explicacion:value.explicacion,pista:value.pista??'',fuente:value.fuente??'',...(validFragment(value.fragmento)?{fragmento:value.fragmento}:{})}
}
function validContent(row,allowMissingAnswer=false,allowMissingQuestion=false){
 return row&&typeof row.pregunta==='string'&&(allowMissingQuestion||row.pregunta.trim())&&row.pregunta.length<=2000&&
 typeof (row.explicacion??'')==='string'&&(allowMissingAnswer||row.explicacion?.trim())&&(row.explicacion??'').length<=12000&&
 typeof (row.pista??'')==='string'&&(row.pista??'').length<=2000&&
 typeof (row.fuente??'')==='string'&&(row.fuente??'').length<=500&&(row.fragmento===undefined||Boolean(validFragment(row.fragmento)))
}
const spreadsheetPrefix=/^(?:\s*[=+\-@]|[\t\r\n]|')/u
function csvCell(value){return spreadsheetPrefix.test(value)?"'"+value:value}
function originalCsvCell(value){return typeof value==='string'&&value.startsWith("'")&&spreadsheetPrefix.test(value.slice(1))?value.slice(1):value}
function selectTeacherFormat(text,isJson){
 if(isJson){
  const payload=JSON.parse(text)
  if(Array.isArray(payload))return {rows:payload}
  if(!payload||payload.formato!==teacherFormat||payload.version!==1)throw Error('El JSON debe ser un paquete docente de Despega o una lista de preguntas.')
  return {subject:payload.materia,mode:payload.modo,rows:payload.preguntas,teacher:true}
 }
 const rows=csv(text)
 if(!rows.length||!Object.hasOwn(rows[0],'formato'))return {rows}
 const {formato,version,materia,modo}=rows[0]
 if(formato!==teacherFormat||version!=='1'||!rows.every(row=>row.formato===formato&&row.version===version&&row.materia===materia&&row.modo===modo)){
  throw Error('El CSV debe contener una sola materia y una versión de paquete compatible.')
 }
 return {subject:originalCsvCell(materia),mode:/^[0-2]$/.test(modo)?Number(modo):null,
  rows:rows.map(row=>{
   const content=Object.fromEntries(Object.entries(contentFields(row)).map(([key,value])=>[key,originalCsvCell(value)]))
   if(row.documento||row.parrafo||row.cita)content.fragmento={documento:originalCsvCell(row.documento),parrafo:Number(row.parrafo),cita:originalCsvCell(row.cita)}
   return content
  }),teacher:true}
}
function teacherPanel(){
 const routes=(s.routes||[]).map((route,index)=>({route,index})).filter(({route,index})=>!isExampleMatter(index+3)&&route.rows.some(row=>validContent(row)))
 return `<details class="reviewGroup teacherPanel"><summary>Paquetes docentes</summary><p>Comparte preguntas, explicaciones, pistas, fuentes y fragmentos vinculados de una materia.</p>
 <button type="button" class="soft" data-onclick="go(7);switchKind(3);el('file').focus()">Importar JSON o CSV</button>
 ${routes.length?`<label for="teacherSubject">Materia para exportar</label><select id="teacherSubject">${routes.map(({route,index})=>`<option value="${index}" ${selectedReview===index+3?'selected':''}>${esc(route.name)}</option>`).join('')}</select>
 <div class="row wrap"><button type="button" class="soft" data-onclick="downloadTeacher('json')">Exportar JSON</button><button type="button" class="soft" data-onclick="downloadTeacher('csv')">Exportar CSV</button></div><small>El archivo excluye el avance, los intentos y las reflexiones del estudiante.</small>`:'<p>Guarda al menos una pregunta propia con su explicación para poder exportarla.</p>'}
 <p id="teacherStatus" role="status"></p></details>`
}
function teacherFile(route,format){
 const questions=route.rows.filter(row=>validContent(row)).map(contentFields)
 if(!questions.length)throw Error('La materia no tiene preguntas completas.')
 if(typeof route.name!=='string'||!route.name.trim()||route.name.length>70)throw Error('El nombre de la materia debe tener entre 1 y 70 caracteres.')
 if(questions.length>teacherLimits.rows)throw Error('La materia supera 500 preguntas. Divídela en materias más pequeñas para exportar.')
 const mode=[0,1,2].includes(route.mode)?route.mode:0
 const metadata={formato:teacherFormat,version:1,materia:route.name,modo:mode}
 const data=format==='json'?JSON.stringify({...metadata,preguntas:questions},null,2):
  '\uFEFF'+Papa.unparse(questions.map(row=>({...metadata,materia:csvCell(route.name),
   pregunta:csvCell(row.pregunta),explicacion:csvCell(row.explicacion),pista:csvCell(row.pista),fuente:csvCell(row.fuente),
   documento:csvCell(row.fragmento?.documento||''),parrafo:row.fragmento?.parrafo||'',cita:csvCell(row.fragmento?.cita||'')})))
 if(new Blob([data]).size>teacherLimits.bytes)throw Error('El archivo supera 2 MB. Divide la materia en archivos más pequeños.')
 return {data,questions:questions.length,omitted:route.rows.length-questions.length}
}
function downloadTeacher(format){
 const route=s.routes?.[Number(el('teacherSubject')?.value)],status=el('teacherStatus')
 if(!route||!status||!['json','csv'].includes(format))return
 try{
  const {data,questions,omitted}=teacherFile(route,format)
  const blob=new Blob([data],{type:(format==='json'?'application/json':'text/csv')+';charset=utf-8'})
  const url=URL.createObjectURL(blob),link=document.createElement('a')
  link.href=url;link.download='despega-'+(norm(route.name).replaceAll(' ','-')||'materia')+'.'+format
  link.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
  status.textContent='Paquete preparado: '+questions+' '+(questions===1?'pregunta':'preguntas')+'.'+(omitted?' Se omitieron '+omitted+' preguntas sin una explicación válida.':'')
 }catch(error){status.textContent=error.message}
}
async function previewRows(){
 const preview=el('preview'),subject=el('subject')
 el('err').textContent='';preview.replaceChildren()
 if(method!==3&&!subject.value.trim()){el('err').textContent='Escribe el tema antes de preparar preguntas.';subject.focus();return}
 let limit=50,teacher=false
 try{
  if(method===0)staged=ideasFor(el('raw').value,+el('mode').value).slice(blockStart(),blockStart()+20)
  if(method===1)staged=[readFields('manual')]
  if(method===2)staged=[1,2].map(i=>({pregunta:el('exit'+i).value.trim()})).filter(x=>x.pregunta)
  if(method===3){
   const file=el('file').files[0]
   if(!file||file.size>teacherLimits.bytes)return fail('Elige un archivo JSON o CSV de hasta 2 MB.')
   const text=(await file.text()).replace(/^\uFEFF/,'')
   if(el('preview')!==preview||method!==3||el('file').files[0]!==file)return
   const parsed=selectTeacherFormat(text,file.name.toLowerCase().endsWith('.json'))
   teacher=parsed.teacher===true
   if(teacher){
    if(typeof parsed.subject!=='string'||!parsed.subject.trim()||parsed.subject.length>70||![0,1,2].includes(parsed.mode))return fail('Revisa la materia y el tipo de preguntas del paquete.')
    subject.value=parsed.subject.trim()
    el('mode').value=String(parsed.mode);el('mode').dispatchEvent(new Event('change',{bubbles:true}))
    limit=teacherLimits.rows
   }else if(!subject.value.trim()){el('err').textContent='Escribe el tema para importar una lista sin materia.';subject.focus();return}
   staged=parsed.rows
  }
  if(!Array.isArray(staged)||!staged.length||staged.length>limit||staged.some(row=>!validContent(row,!teacher,method===0))){
   return fail('Incluye entre 1 y '+limit+' preguntas válidas. Revisa que cada una tenga texto y explicación.')
  }
  fillMode()
  renderPreview()
 }catch(error){
  if(el('preview')===preview)fail(error instanceof SyntaxError||error.message==='CSV'?'No pude leer el archivo. Verifica el formato y los encabezados.':error.message)
 }
}

function renderPreview(scroll=true){
 markup(el('preview')).html=`<h2>Revisa tus preguntas</h2><p>${method===2?'Las preguntas se programarán para mañana.':'Lee cada pregunta junto con su respuesta. Edita lo que haga falta y quita las que no quieras repasar.'}</p>${staged.map((v,i)=>`<div class="note" id="item${i}" ${v.hidden?'hidden':''}><div class="spread"><strong>Pregunta ${i+1}</strong><button data-onclick="el('item${i}').hidden=true">Quitar</button></div>${fields(i,v)}${validFragment(v.fragmento)?`<p><small>Fragmento vinculado · ${esc(v.fragmento.documento)}, párrafo ${v.fragmento.parrafo}</small></p>`:''}</div>`).join('')}<button class="primary" data-onclick="commitRows()">Guardar en mi materia</button>`
 if(scroll){el('preview').querySelector('h2').setAttribute('tabindex','-1');el('preview').querySelector('h2').focus()}
}
function commitRows(){let name=el('subject').value.trim(),mode=+el('mode').value,rows=staged.map((_,i)=>el('item'+i).hidden?null:readFields(i)).filter(Boolean);if(!name||name.length>70||!rows.length||rows.some(x=>!validContent(x,method===2)))return fail('Completa cada reto. Máximo 2.000 caracteres por pregunta o pista y 12.000 por explicación.');s.routes??=[];let route=s.routes.find(x=>normalizedKey(x.name)===normalizedKey(name));if(!route){route={name,mode,rows:[]};s.routes.push(route)}
let seen=new Set(route.rows.map(x=>normalizedKey(x.pregunta)));const beforeDedup=rows.length;rows=rows.filter(x=>{let v=normalizedKey(x.pregunta);if(seen.has(v))return false;seen.add(v);return true});if(!rows.length)return fail('No se agregó ninguna pregunta. Las que elegiste ya están guardadas en esta materia.');let d=new Date();d.setDate(d.getDate()+1);d.setHours(0,0,0,0);let batch=globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2);rows.forEach((x,i)=>{x.id='user-'+batch+'-'+i;if(method===2)x.scheduled=+d;route.rows.push(x)});hydrate();if(!save()){route.rows.splice(-rows.length);if(!route.rows.length)s.routes.splice(s.routes.indexOf(route),1);hydrate();return fail('No se pudo guardar. Conserva una copia de tus apuntes y verifica el almacenamiento del navegador.')}let idx=s.routes.indexOf(route)+3;rememberDesk();studyDraft.preview=[];for(const id of ['qmanual','amanual','pmanual','fmanual','exit1','exit2'])studyDraft.fields[id]='';markup(main).html=`<section class="box"><div class="tag">${esc(name)}</div><h1>${rows.length} ${rows.length===1?'reto guardado':'retos guardados'}</h1><p>${method===2?'Aparecerán en Repaso mañana.':'Ya puedes responder tus preguntas de memoria. Si prefieres, búscalas después en Repaso.'}</p>${beforeDedup>rows.length?'<p role="status">Se omitieron '+(beforeDedup-rows.length)+' coincidencias. Se conservaron las preguntas guardadas y su avance.</p>':''}<div class="row wrap"><button class="primary" data-onclick="prepare(${idx})">Practicar ahora</button><button class="soft" data-onclick="selectedReview=${idx};go(2)">Ver esta materia en Repaso</button></div></section>`;scrollTo(0,0)}
function addReference(){let a=s.active;if(!a||!Array.isArray(a.ids)||a.index>=a.ids.length)return;let q=all.find(x=>x.id===a.ids[a.index]),input=el('reference');if(!q||!input)return;let v=input.value.trim();if(!v){input.value='';return input.reportValidity()}let row=(s.routes||[]).flatMap(r=>r.rows||[]).find(r=>r.id===q.id);if(row)row.explicacion=v;s.refs??={};s.refs[q.id]=v;q.explicacion=esc(v);delete a.reference;save();go(1);let solution=el('solution');if(solution)solution.focus()}
function block(m){s.block={min:m,left:m*60000,end:0,ids:[],index:0,free:true};go(1)}
function finishFreeFocus(){
 const block=s.block;if(!block||s.active)return
 const elapsed=Math.max(0,block.min*60000-(block.rest?block.resume||0:remaining(block)))
 if(!elapsed){delete s.block;go(0);return}
 const before=asArray(s.freeHistory)
 s.freeHistory=[{date:Date.now(),elapsed},...before].slice(0,100)
 delete s.block;go(3)
}
function freeFocus(){s.block??={min:25,left:1500000,end:0,ids:[],index:0,free:true};return `<div class="studio">${panel(s.block)}<section id="task" class="box" ${s.block.rest?'hidden':''}><h1>Bloque de enfoque</h1><p>Ajusta el tiempo, elige un sonido si te ayuda y trabaja en una tarea a la vez.</p><button class="soft" data-onclick="${reading?'go(10)':'openReading()'}">${reading?'Volver a la lectura':'Leer mis apuntes'}</button><div class="row wrap">${[10,25,40].map(m=>`<button class="chip" aria-pressed="${s.block.min===m}" data-onclick="if(!s.block.end||confirm('¿Cambiar la duración y reiniciar el reloj?'))block(${m})">${m} min</button>`).join('')}</div><h2 class="space">Practicar con retos</h2><label for="focusSubject">Materia</label><select id="focusSubject" style="margin-bottom:15px"><option value="">Elige una materia</option>${matterOptions(Number.isInteger(s.history[0]?.i)&&!isExampleMatter(s.history[0].i)?s.history[0].i:null)}</select><p id="focusSubjectHint" role="status">Puedes iniciar el reloj libre sin elegir una materia.</p>${energyButtons()}<button class="soft" data-onclick="finishFreeFocus()">Cerrar bloque libre</button></section><section class="box" id="relax" ${s.block.rest?'':'hidden'}><h2>Descansa un momento</h2><p>El reloj de Focus se conserva. Vuelve cuando quieras.</p></section></div>`}
function startStudyWriter(mode){
 writerMode=mode
 try{expectedData=localStorage.getItem(key);expectedMode=localStorage.getItem(sharedKey);shared=expectedMode==='1'}catch{}
 s=readState()
 storageMode=storageWarn?'memory':shared||mode==='session'?'session':'persistent'
 if(storageWarn)el('warn').textContent=storageWarn
 else if(mode==='session')el('warn').textContent='Guardado temporal. Este navegador conserva los cambios en esta pestaña. Descarga tu registro antes de cerrarla.'
 hydrate();updatePrivacyBar();go(0)
}
function renderWriterUnavailable(){
 writerMode='blocked'
 document.querySelector('nav').inert=true
 document.querySelector('footer').inert=true
 main.replaceChildren()
 const panel=document.createElement('section'),title=document.createElement('h1'),help=document.createElement('p'),retry=document.createElement('button')
 panel.className='box';title.textContent='Despega ya está abierto en otra pestaña'
 help.textContent='Continúa en la pestaña que está guardando tu avance. Si ya la cerraste, vuelve a comprobar.'
 retry.className='primary';retry.type='button';retry.textContent='Volver a comprobar'
 retry.addEventListener('click',()=>location.reload())
 panel.append(title,help,retry);main.append(panel)
 title.tabIndex=-1;title.focus()
}
function startProtectedStudy(){
 if(!navigator.locks?.request){startStudyWriter('session');return}
 navigator.locks.request(key,{ifAvailable:true},lock=>{
  if(!lock){renderWriterUnavailable();return}
  startStudyWriter('exclusive')
  return new Promise(resolve=>{releaseWriter=resolve})
 }).catch(()=>{if(writerMode==='starting')startStudyWriter('session')})
}
window.addEventListener('pagehide',()=>{
 if(!releaseWriter)return
 writerMode='blocked';releaseWriter();releaseWriter=null
})
window.addEventListener('pageshow',event=>{if(event.persisted&&writerMode==='blocked')location.reload()})
startProtectedStudy()
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))
















